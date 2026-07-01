const db = require('../db');

const UserModel = {
    findByUsername: async (username) => {
        const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        return rows;
    }
};

module.exports = UserModel;
