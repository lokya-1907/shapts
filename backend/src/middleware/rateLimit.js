const buckets = new Map();

export const rateLimit =
  ({ windowMs = 60_000, limit = 30 } = {}) =>
  (req, res, next) => {
    const key = req.ip;
    const now = Date.now();
    const bucket = buckets.get(key) || { count: 0, expires: now + windowMs };
    if (now > bucket.expires) {
      bucket.count = 0;
      bucket.expires = now + windowMs;
    }
    bucket.count += 1;
    buckets.set(key, bucket);
    if (bucket.count > limit) {
      return res.status(429).json({ message: 'Too many requests' });
    }
    return next();
  };

export default rateLimit;

