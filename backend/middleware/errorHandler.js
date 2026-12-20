function errorHandler(error, req, res, next) {
  console.error(error.message);

  if (error.code === 11000) {
    const field = Object.keys(error.keyValue || {})[0] || 'field';
    return res.status(409).json({ success: false, message: `A student with this ${field} already exists.` });
  }

  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map(item => item.message);
    return res.status(400).json({ success: false, message: messages.join('. ') });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid value supplied.' });
  }

  if (error.name === 'MongoServerError' || error.name === 'MongoNetworkError') {
    return res.status(503).json({ success: false, message: 'Database is temporarily unavailable. Please try again later.' });
  }

  if (res.headersSent) {
    return next(error);
  }

  const isProduction = process.env.NODE_ENV === 'production';
  const isNotFound = error.status === 404 || (error.message && error.message.includes('not found'));
  const isInternal = !isProduction && (error.status === undefined || error.status >= 500);
  if (isNotFound) {
    return res.status(404).json({ success: false, message: 'Resource not found.' });
  }
  if (isInternal) {
    return res.status(500).json({ success: false, message: isProduction ? 'Something went wrong.' : error.message });
  }
  return res.status(500).json({ success: false, message: 'Something went wrong.' });
}

module.exports = errorHandler;
