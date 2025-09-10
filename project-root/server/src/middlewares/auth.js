// placeholder auth middleware - check Authorization header for Bearer token
module.exports = function auth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'Unauthorized' });
  // in real app, verify JWT here
  next();
};
