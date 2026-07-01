const loginAttempts = new Map();
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 5;

const loginRateLimiter = (req, res, next) => {
    const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const now = Date.now();

    if (!loginAttempts.has(ip)) {
        loginAttempts.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
        return next();
    }

    const attempt = loginAttempts.get(ip);
    if (now > attempt.resetTime) {
        loginAttempts.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
        return next();
    }

    attempt.count += 1;
    if (attempt.count > MAX_ATTEMPTS) {
        const remainingTime = Math.ceil((attempt.resetTime - now) / 1000 / 60);
        return res.status(429).json({
            error: `Too many login attempts. Please try again in ${remainingTime} minutes.`
        });
    }
    next();
};

module.exports = loginRateLimiter;
