import { extractTextFromFile } from '../services/fileParserService.js';
import { analyzeNoticeWithLLM } from '../services/llmService.js';
import Notice from '../models/Notice.js';
import { isDbConnected } from '../config/db.js';

/**
 * Validates whether the given text is valid document content (not empty or obvious gibberish).
 * @param {string} text 
 * @returns {{ valid: boolean, error?: string }}
 */
function validateNoticeInput(text) {
  if (!text || typeof text !== 'string') {
    return { valid: false, error: 'Please provide the document text or upload a valid file/image.' };
  }

  const trimmed = text.trim();

  if (trimmed.length < 15) {
    return { valid: false, error: 'Document text is too short (minimum 15 characters). Please provide a complete document.' };
  }

  // Check if string is just repeated single character or spaces
  const uniqueChars = new Set(trimmed.replace(/\s+/g, ''));
  if (uniqueChars.size <= 3 && trimmed.length > 30) {
    return { valid: false, error: 'The provided content appears to be invalid or unreadable. Please provide a real notice, memo, or circular.' };
  }

  return { valid: true };
}

/**
 * POST /api/analyze
 * Accepts JSON body { "text": "..." } OR multipart/form-data with "file" field (images, docs, pdfs, txt).
 */
export async function analyzeNotice(req, res, next) {
  try {
    let noticeText = '';

    // 1. Check if a file/image was uploaded
    if (req.file) {
      noticeText = await extractTextFromFile(
        req.file.buffer,
        req.file.originalname,
        req.file.mimetype
      );
    } else if (req.body && req.body.text) {
      // 2. Otherwise check for JSON text
      noticeText = req.body.text;
    } else {
      return res.status(400).json({
        error: 'Please paste document text or upload a file (.png, .jpg, .docx, .pdf, .txt).'
      });
    }

    // 3. Validate text content
    const validation = validateNoticeInput(noticeText);
    if (!validation.valid) {
      return res.status(400).json({
        error: validation.error
      });
    }

    // 4. Perform LLM analysis & simplification
    const analysisResult = await analyzeNoticeWithLLM(noticeText);

    // 5. Fire-and-forget MongoDB save (Optional / Stretch)
    if (isDbConnected()) {
      Notice.create({
        rawText: noticeText,
        summary: analysisResult.summary,
        deadlines: analysisResult.deadlines,
        eligibility: analysisResult.eligibility,
        checklist: analysisResult.checklist
      }).then(() => {
        console.log('[DB] Notice successfully persisted to MongoDB (background).');
      }).catch(dbErr => {
        console.warn('[DB] Non-blocking background save failed:', dbErr.message);
      });
    }

    // 6. Return response matching the enhanced contract
    return res.status(200).json({
      summary: analysisResult.summary,
      importantToRemember: analysisResult.importantToRemember || [],
      deadlines: analysisResult.deadlines || [],
      eligibility: analysisResult.eligibility || [],
      checklist: analysisResult.checklist || []
    });
  } catch (error) {
    next(error);
  }
}
