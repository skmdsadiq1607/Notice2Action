import Anthropic from '@anthropic-ai/sdk';
import { validateAnalysisResult } from '../utils/jsonSchema.js';
import { sampleNotices } from '../data/sampleNotices.js';

let anthropicClient = null;

function getAnthropicClient() {
  if (!anthropicClient && process.env.ANTHROPIC_API_KEY) {
    anthropicClient = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY
    });
  }
  return anthropicClient;
}

const SYSTEM_PROMPT = `You are Notice2Action, an expert legal, financial, and government document parser.
Your task is to analyze the provided formal notice and transform it into clear, plain-language, actionable information.

You must respond with ONLY valid JSON matching this exact schema:
{
  "summary": "3 to 5 clear, plain-language sentences summarizing what the notice is about, what is at stake, and the core message in 8th-grade reading level.",
  "deadlines": [
    {
      "date": "Exact date/time or timeframe specified in the notice",
      "description": "What must be done by this date or what happens if missed"
    }
  ],
  "eligibility": [
    "Specific eligibility criteria, relief options, exemptions, rights, or conditions mentioned in the notice"
  ],
  "checklist": [
    "Ordered, concrete, high-priority step-by-step actions the recipient must take (start each with an action verb)"
  ]
}

Guidelines:
- If no explicit deadlines exist, provide [{ "date": "No strict deadline mentioned", "description": "Review notice and verify your account status" }].
- Never include markdown code fences (\`\`\`json). Output pure parseable JSON.`;

/**
 * Calls Groq API for ultra-fast structured analysis.
 */
async function callGroqAPI(noticeText, apiKey) {
  const modelsToTry = ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'qwen/qwen3.6-27b'];

  for (const model of modelsToTry) {
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: `Analyze the following notice and output pure JSON matching the schema:\n\n${noticeText}` }
          ],
          response_format: { type: 'json_object' },
          temperature: 0.1
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.warn(`[Groq] Model ${model} failed (${response.status}):`, errorData.error?.message);
        continue;
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (content) {
        return content;
      }
    } catch (err) {
      console.warn(`[Groq] Error with ${model}:`, err.message);
    }
  }

  throw new Error('Groq API calls exhausted all available models.');
}

/**
 * Analyses notice text using available LLM providers (Groq / Anthropic) with fallback to sample data.
 * 
 * @param {string} noticeText - The raw text of the notice.
 * @returns {Promise<{ summary: string, deadlines: Array, eligibility: Array, checklist: Array }>}
 */
export async function analyzeNoticeWithLLM(noticeText) {
  const cleanText = (noticeText || '').trim();

  // 1. Check if text matches any sample notice for instant deterministic response
  const matchedSample = sampleNotices.find(sample => 
    cleanText.includes(sample.title) || 
    (sample.rawText.length > 50 && cleanText.slice(0, 80) === sample.rawText.slice(0, 80))
  );

  const groqKey = process.env.GROQ_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  let rawResponse = '';

  try {
    // A. Priority 1: Groq API (Sub-second inference speed)
    if (groqKey) {
      console.log('[LLM Service] Analyzing notice via Groq API...');
      rawResponse = await callGroqAPI(cleanText, groqKey);
    } 
    // B. Priority 2: Anthropic Claude API
    else if (anthropicKey) {
      console.log('[LLM Service] Analyzing notice via Anthropic Claude...');
      const client = getAnthropicClient();
      const message = await client.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 1500,
        temperature: 0.1,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: `Analyze the following notice and output pure JSON:\n\n${cleanText}` }]
      });

      if (message?.content && Array.isArray(message.content)) {
        for (const block of message.content) {
          if (block.type === 'text') rawResponse += block.text;
        }
      }
    } 
    // C. No API keys configured -> fallback to pre-computed sample
    else {
      if (matchedSample) {
        console.log(`[LLM Service] No API Key set. Serving matched pre-computed sample: ${matchedSample.title}`);
        return matchedSample.analysis;
      }
      throw new Error('No LLM API key configured in backend/.env.');
    }

    rawResponse = (rawResponse || '').trim();

    // Clean any markdown formatting if present
    if (rawResponse.startsWith('```json')) rawResponse = rawResponse.slice(7);
    if (rawResponse.startsWith('```')) rawResponse = rawResponse.slice(3);
    if (rawResponse.endsWith('```')) rawResponse = rawResponse.slice(0, -3);
    rawResponse = rawResponse.trim();

    const parsedData = JSON.parse(rawResponse);
    const validation = validateAnalysisResult(parsedData);

    if (!validation.valid) {
      console.error('[LLM Service] Schema validation failed:', validation.errors);
      if (matchedSample) return matchedSample.analysis;
      const err = new Error('Could not analyze this notice. Please try again or use a sample notice.');
      err.status = 502;
      throw err;
    }

    return validation.data;
  } catch (error) {
    console.error('[LLM Service] API Exception:', error.message || error);

    if (matchedSample) {
      console.log('[LLM Service] Falling back to matched pre-computed sample analysis.');
      return matchedSample.analysis;
    }

    const fallbackErr = new Error('Could not analyze this notice. Please try again or use a sample notice.');
    fallbackErr.status = 502;
    throw fallbackErr;
  }
}
