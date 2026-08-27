import Anthropic from '@anthropic-ai/sdk';
import { validateAnalysisResult } from '../utils/jsonSchema.js';
import { sampleNotices } from '../data/sampleNotices.js';

let anthropicClient = null;

function getClient() {
  if (!anthropicClient && process.env.ANTHROPIC_API_KEY) {
    anthropicClient = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY
    });
  }
  return anthropicClient;
}

const SYSTEM_PROMPT = `You are Notice2Action, an expert legal, financial, and government document parser.
Your task is to analyze the provided formal notice and transform it into clear, plain-language, actionable information.

You must respond with ONLY valid JSON matching this exact schema, with no markdown formatting or fences (do not use \`\`\`json or \`\`\`), no preamble, and no postscript:
{
  "summary": "3 to 5 clear, plain-language sentences summarizing what the notice is about, what is at stake, and the core message.",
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
    "Ordered, concrete, high-priority step-by-step actions the recipient must take"
  ]
}

Guidelines:
- Summary must be written in simple, 8th-grade reading level, converting legalese/bureaucracy into clear human language.
- Deadlines should capture every single explicit or relative timeline (e.g. 'within 30 days of notice date', 'by October 15, 2024 at 5:00 PM').
- If no specific deadlines are found, provide [{ "date": "No strict deadline mentioned", "description": "Review notice and verify your account status" }].
- Eligibility should cover rights of appeal, installment/relief options, dispute qualifications, or requirement criteria.
- Checklist must be actionable, concise instructions starting with strong action verbs (e.g., 'Verify...', 'Gather...', 'Submit...', 'Contact...').
- Strictly adhere to pure JSON output.`;

/**
 * Analyses notice text using Anthropic Claude (claude-sonnet-4-6).
 * Handles timeouts, network issues, malformed JSON, and schema validation.
 * 
 * @param {string} noticeText - The raw text of the notice.
 * @returns {Promise<{ summary: string, deadlines: Array, eligibility: Array, checklist: Array }>}
 */
export async function analyzeNoticeWithLLM(noticeText) {
  const cleanText = (noticeText || '').trim();

  // Check if text matches any sample notice for instant deterministic response
  const matchedSample = sampleNotices.find(sample => 
    cleanText.includes(sample.title) || 
    (sample.rawText.length > 50 && cleanText.slice(0, 80) === sample.rawText.slice(0, 80))
  );
  
  const client = getClient();

  // If no Anthropic API key is set, check fallback or throw graceful error
  if (!client) {
    if (matchedSample) {
      console.log(`[LLM Service] No API Key set. Serving matched pre-computed sample: ${matchedSample.title}`);
      return matchedSample.analysis;
    }

    console.warn('[LLM Service] ANTHROPIC_API_KEY is not configured in backend/.env');
    const err = new Error('Anthropic API key is not configured. Please set ANTHROPIC_API_KEY in backend/.env or use a preloaded sample notice.');
    err.status = 502;
    throw err;
  }

  try {
    const userPrompt = `Analyze the following notice and output pure JSON:\n\n${cleanText}`;

    // Single call to Anthropic API using claude-sonnet-4-6
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1500,
      temperature: 0.1,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: userPrompt
        }
      ]
    });

    // Extract text response
    let rawResponse = '';
    if (message && message.content && Array.isArray(message.content)) {
      for (const block of message.content) {
        if (block.type === 'text') {
          rawResponse += block.text;
        }
      }
    }

    rawResponse = rawResponse.trim();

    // Strip markdown fences if present despite system instructions
    if (rawResponse.startsWith('```json')) {
      rawResponse = rawResponse.slice(7);
    } else if (rawResponse.startsWith('```')) {
      rawResponse = rawResponse.slice(3);
    }
    if (rawResponse.endsWith('```')) {
      rawResponse = rawResponse.slice(0, -3);
    }
    rawResponse = rawResponse.trim();

    // Parse JSON
    let parsedData;
    try {
      parsedData = JSON.parse(rawResponse);
    } catch (parseError) {
      console.error('[LLM Service] JSON parse failed on LLM output:', rawResponse);
      const err = new Error('Could not analyze this notice. Please try again or use a sample notice.');
      err.status = 502;
      throw err;
    }

    // Validate against required schema
    const validation = validateAnalysisResult(parsedData);
    if (!validation.valid) {
      console.error('[LLM Service] Schema validation failed:', validation.errors);
      const err = new Error('Could not analyze this notice. Please try again or use a sample notice.');
      err.status = 502;
      throw err;
    }

    return validation.data;
  } catch (error) {
    // If the error was already tagged with status 502, rethrow
    if (error.status === 502) {
      // If we have a matching sample notice, fallback to it
      if (matchedSample) {
        console.log('[LLM Service] Fallback to pre-computed sample analysis.');
        return matchedSample.analysis;
      }
      throw error;
    }

    console.error('[LLM Service] API Exception:', error.message || error);

    // Fallback to matched sample if available
    if (matchedSample) {
      console.log('[LLM Service] API Error occurred. Falling back to pre-computed sample analysis.');
      return matchedSample.analysis;
    }

    const fallbackErr = new Error('Could not analyze this notice. Please try again or use a sample notice.');
    fallbackErr.status = 502;
    throw fallbackErr;
  }
}
