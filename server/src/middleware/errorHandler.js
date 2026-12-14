export function errorHandler(error, req, res, next) {
  console.error(error.name);
  res.status(503).json({ error: 'Content service unavailable. Please try again later.' });
}
