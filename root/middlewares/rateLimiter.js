const rateLimit = {};

module.exports = (req, res, next) => {
  const ip = req.ip;
  const now = Date.now();

  if (!rateLimit[ip]) rateLimit[ip] = [];
  rateLimit[ip] = rateLimit[ip].filter(ts => now - ts < 60000); // keep last 1 min

  if (rateLimit[ip].length >= 3) {
    return res.status(429).json({ error: 'Too many requests, try again later' });
  }

  rateLimit[ip].push(now);
  next();
};
