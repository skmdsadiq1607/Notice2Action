import multer from 'multer';

/**
 * Centralized error-handling middleware.
 * Ensures consistent JSON response shape `{ error: "message" }` and never leaks stack traces.
 */
export function errorHandler(err, req, res, next) {
  console.error('[Error Handler]', err.message || err);

  // Handle Multer errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        error: 'File is too large. Maximum supported file size is 5MB.'
      });
    }
    return res.status(400).json({
      error: `File upload error: ${err.message}`
    });
  }

  // Handle custom status errors (e.g. fileFilter 400s)
  const status = err.status || err.statusCode || 500;
  const message = err.status
    ? err.message
    : (status === 502
        ? err.message || 'Could not analyze this notice. Please try again or use a sample notice.'
        : 'An unexpected error occurred while processing your request. Please try again.');

  return res.status(status).json({
    error: message
  });
}
