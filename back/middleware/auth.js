const jwt = require('jsonwebtoken');
const RefreshTokenModel = require('../models/refreshTokenModel');

const authenticate = async (req, res, next) => {
    let token = req.cookies.token;
    
    // Check Authorization header as fallback
    if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
        try {
            // Verify access token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            return next();
        } catch (err) {
            // If the access token is invalid but NOT expired, deny access immediately
            if (err.name !== 'TokenExpiredError') {
                return res.status(403).json({ error: 'Invalid token' });
            }
            // If it is expired, we will attempt to fall through to refresh token validation
        }
    }

    // Try to refresh via refresh token
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        return res.status(403).json({ error: 'Access denied. Session expired.' });
    }

    try {
        // Verify refresh token signature & expiry
        const decodedRefresh = jwt.verify(refreshToken, process.env.JWT_SECRET);

        // Fetch database record
        const tokenRecord = await RefreshTokenModel.findByToken(refreshToken);
        if (!tokenRecord) {
            return res.status(403).json({ error: 'Session revoked. Please log in again.' });
        }

        // Additional security check 1: User-Agent validation
        const currentUA = req.headers['user-agent'] || '';
        if (tokenRecord.user_agent !== currentUA) {
            console.warn(`User-Agent mismatch: expected "${tokenRecord.user_agent}", got "${currentUA}"`);
            // Delete compromised token
            await RefreshTokenModel.deleteByToken(refreshToken);
            res.clearCookie('token');
            res.clearCookie('refreshToken');
            return res.status(403).json({ error: 'Security alert: Session hijacked. Please log in again.' });
        }

        // Additional security check 2: Expiry check in DB
        const now = new Date();
        const expiresAt = new Date(tokenRecord.expires_at);
        if (now > expiresAt) {
            await RefreshTokenModel.deleteByToken(refreshToken);
            res.clearCookie('token');
            res.clearCookie('refreshToken');
            return res.status(403).json({ error: 'Session expired. Please log in again.' });
        }

        // Transparently issue new access token
        const newAccessToken = jwt.sign(
            { id: decodedRefresh.id, username: decodedRefresh.username },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );

        res.cookie('token', newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
            maxAge: 15 * 60 * 1000 // 15 minutes
        });

        req.user = { id: decodedRefresh.id, username: decodedRefresh.username };
        next();
    } catch (err) {
        console.error("Refresh token validation failed:", err);
        return res.status(403).json({ error: 'Invalid session. Please log in again.' });
    }
};

module.exports = authenticate;