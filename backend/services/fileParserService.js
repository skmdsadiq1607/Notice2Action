import pdfParse from 'pdf-parse';
import path from 'path';

/**
 * Extracts plain text from an uploaded file buffer.
 * Supports .txt and text-based .pdf files.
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

  // 1. Text files (.txt)
  if (ext === '.txt' || mimetype === 'text/plain') {
    const text = buffer.toString('utf-8').trim();
    if (!text || text.length < 20) {
      const error = new Error('The text file does not contain enough readable content (minimum 20 characters required).');
      error.status = 400;
      throw error;
    }
    return text;
  }

  // 2. PDF files (.pdf)
  if (ext === '.pdf' || mimetype === 'application/pdf') {
    try {
      const data = await pdfParse(buffer);
      const text = (data.text || '').trim();

      if (!text || text.length < 20) {
        const error = new Error(
          'No readable text could be extracted from this PDF. Please ensure this is a text-based PDF (OCR for scanned images is not supported) or paste the notice text directly.'
        );
        error.status = 400;
        throw error;
      }

      return text;
    } catch (parseErr) {
      // If error already has a status, rethrow
      if (parseErr.status) throw parseErr;

      console.error('[PDF Parse Error]', parseErr.message);
      const error = new Error(
        'Failed to read PDF. Scanned or image-only PDFs cannot be parsed without OCR. Please use a text-based document or paste the text.'
      );
      error.status = 400;
      throw error;
    }
  }

  const error = new Error('Unsupported file format. Please upload a .txt or text-based .pdf document.');
  error.status = 400;
  throw error;
}
