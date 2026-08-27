import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import { createWorker } from 'tesseract.js';
import path from 'path';

/**
 * Performs Optical Character Recognition (OCR) on an image buffer using Tesseract.js.
 * @param {Buffer} buffer 
 * @returns {Promise<string>}
 */
async function performOCR(buffer) {
  let worker = null;
  try {
    console.log('[OCR] Initializing Tesseract OCR worker for image/scanned document...');
    worker = await createWorker('eng');
    const ret = await worker.recognize(buffer);
    await worker.terminate();
    return (ret.data?.text || '').trim();
  } catch (err) {
    if (worker) {
      try { await worker.terminate(); } catch (_) {}
    }
    console.error('[OCR Error]', err.message);
    throw new Error('Could not read text from this image. Please ensure the image is clear and legible.');
  }
}

/**
 * Extracts plain text from any uploaded file buffer (Images, Word Docs, PDFs, Text).
 * 
 * @param {Buffer} buffer - File buffer from multer
 * @param {string} originalname - Original file name
 * @param {string} mimetype - MIME type of the uploaded file
 * @returns {Promise<string>} - Extracted text string
 */
export async function extractTextFromFile(buffer, originalname, mimetype) {
  if (!buffer || buffer.length === 0) {
    const error = new Error('The uploaded file is empty.');
    error.status = 400;
    throw error;
  }

  const ext = path.extname(originalname || '').toLowerCase();
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.bmp', '.tiff', '.heic'];

  // 1. Image Files (.jpg, .png, .webp, .jpeg, etc.) -> OCR
  if (imageExtensions.includes(ext) || (mimetype && mimetype.startsWith('image/'))) {
    const ocrText = await performOCR(buffer);
    if (!ocrText || ocrText.length < 10) {
      const error = new Error('Could not extract readable text from the uploaded image. Please ensure the photo/scan is clear and well-lit.');
      error.status = 400;
      throw error;
    }
    return ocrText;
  }

  // 2. Word Documents (.docx, .doc) -> Mammoth
  if (ext === '.docx' || ext === '.doc' || (mimetype && mimetype.includes('word'))) {
    try {
      const result = await mammoth.extractRawText({ buffer });
      const text = (result.value || '').trim();
      if (!text || text.length < 15) {
        const error = new Error('The Word document does not contain readable text content.');
        error.status = 400;
        throw error;
      }
      return text;
    } catch (err) {
      console.error('[Word Parse Error]', err.message);
      const error = new Error('Failed to read Word document. Please ensure it is not corrupted or export it as text/PDF.');
      error.status = 400;
      throw error;
    }
  }

  // 3. PDF Files (.pdf) -> pdf-parse with OCR fallback for scanned pages
  if (ext === '.pdf' || mimetype === 'application/pdf') {
    try {
      const data = await pdfParse(buffer);
      let text = (data.text || '').trim();

      // If PDF has no digital text layer (it is a scanned image PDF), run OCR
      if (!text || text.length < 15) {
        console.log('[PDF Parser] Digital text layer empty. Attempting OCR on scanned PDF buffer...');
        text = await performOCR(buffer);
      }

      if (!text || text.length < 15) {
        const error = new Error('No readable text could be extracted from this PDF. Please ensure the document is clear or paste text directly.');
        error.status = 400;
        throw error;
      }

      return text;
    } catch (parseErr) {
      if (parseErr.status) throw parseErr;
      console.error('[PDF Parse Error]', parseErr.message);
      // Fallback to OCR
      try {
        const text = await performOCR(buffer);
        if (text && text.length >= 15) return text;
      } catch (_) {}

      const error = new Error('Failed to read PDF document. Please ensure it is legible or paste the text directly.');
      error.status = 400;
      throw error;
    }
  }

  // 4. Plain Text & Others (.txt, .md, .csv, .rtf)
  const text = buffer.toString('utf-8').trim();
  if (!text || text.length < 15) {
    const error = new Error('The file does not contain enough text content (minimum 15 characters required).');
    error.status = 400;
    throw error;
  }

  return text;
}
