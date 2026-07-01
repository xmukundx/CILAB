const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
const RefreshTokenModel = require('../models/refreshTokenModel');

const hashPassword = (password, salt) => {
    return crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
};

const login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const rows = await UserModel.findByUsername(username);
        if (rows.length === 0) return res.status(401).json({ error: 'Invalid credentials' });

        const user = rows[0];
        let isValid = false;
        if (user.salt) {
            try {
                const computedHash = hashPassword(password, user.salt);
                if (computedHash === user.password_hash) isValid = true;
            } catch (hashErr) {
                console.error("Hash calculation error:", hashErr);
            }
        }
        if (password === user.password_hash) {
            isValid = true;
        }
        if (isValid) {
            // Generate Access Token (short lived: 15 minutes)
            const token = jwt.sign(
                { id: user.id, username: user.username },
                process.env.JWT_SECRET,
                { expiresIn: '15m' }
            );

            // Generate Refresh Token (long lived: 7 days)
            const refreshToken = jwt.sign(
                { id: user.id, username: user.username },
                process.env.JWT_SECRET,
                { expiresIn: '7d' }
            );

            // Save Refresh Token to database
            const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
            const userAgent = req.headers['user-agent'] || '';
            await RefreshTokenModel.create(user.id, refreshToken, userAgent, expiresAt);

            // Set Access Token cookie (15 mins)
            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
                maxAge: 15 * 60 * 1000
            });

            // Set Refresh Token cookie (7 days)
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            res.status(200).json({ message: 'Login successful'});
        } else {
            res.status(401).json({ error: 'Invalid credentials' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const verify = (req, res) => {
    res.status(200).json({ authenticated: true, user: req.user });
};

const logout = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (refreshToken) {
        try {
            await RefreshTokenModel.deleteByToken(refreshToken);
        } catch (err) {
            console.error("Error deleting refresh token on logout:", err);
        }
    }

    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax'
    });

    res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax'
    });

    res.status(200).json({ message: 'Logged out successfully' });
};

module.exports = {
    login,
    verify,
    logout
};
