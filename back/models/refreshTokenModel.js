const db = require('../db');

const RefreshTokenModel = {
    create: async (userId, token, userAgent, expiresAt) => {
        const [result] = await db.query(
            'INSERT INTO refresh_tokens (user_id, token, user_agent, expires_at) VALUES (?, ?, ?, ?)',
            [userId, token, userAgent, expiresAt]
        );
        return result;
    },
    findByToken: async (token) => {
        const [rows] = await db.query('SELECT * FROM refresh_tokens WHERE token = ?', [token]);
        return rows[0] || null;
    },
    deleteByToken: async (token) => {
        const [result] = await db.query('DELETE FROM refresh_tokens WHERE token = ?', [token]);
        return result;
    },
    deleteByUserId: async (userId) => {
        const [result] = await db.query('DELETE FROM refresh_tokens WHERE user_id = ?', [userId]);
        return result;
    }
};

module.exports = RefreshTokenModel;
