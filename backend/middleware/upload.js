import multer from 'multer';
import path from 'path';

// Memory storage to process buffers directly in memory
const storage = multer.memoryStorage();

// Allowed file extensions and MIME types
const allowedExtensions = [
  '.txt', '.pdf', '.docx', '.doc', '.rtf', '.md', '.csv',
  '.jpg', '.jpeg', '.png', '.webp', '.bmp', '.tiff', '.heic'
];

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname || '').toLowerCase();
  
  if (allowedExtensions.includes(ext) || file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf' || file.mimetype.includes('word') || file.mimetype.includes('text')) {
    cb(null, true);
  } else {
    const error = new Error('Unsupported file format. Please upload an image (.png, .jpg, .webp), document (.docx, .pdf, .txt), or scanned notice.');
    error.status = 400;
    cb(error, false);
  }
};

// 15MB maximum file size for high-res photo uploads and documents
export const upload = multer({
  storage,
  limits: {
    fileSize: 15 * 1024 * 1024 // 15 MB
  },
  fileFilter
});
