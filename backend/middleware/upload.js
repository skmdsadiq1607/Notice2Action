import multer from 'multer';
import path from 'path';

// Memory storage to process buffers directly in memory
const storage = multer.memoryStorage();

// File filter: accept only text (.txt) and pdf (.pdf)
const fileFilter = (req, file, cb) => {
  const allowedExtensions = ['.txt', '.pdf'];
  const ext = path.extname(file.originalname).toLowerCase();
  const allowedMimeTypes = ['text/plain', 'application/pdf'];

  if (allowedExtensions.includes(ext) || allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    const error = new Error('Unsupported file type. Please upload a .txt or text-based .pdf document.');
    error.status = 400;
    cb(error, false);
  }
};

// 5MB maximum file size for fast parsing
export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB
  },
  fileFilter
});
