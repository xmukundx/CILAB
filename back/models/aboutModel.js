const db = require('../db');

const AboutModel = {
    getAbout: async () => {
        const [rows] = await db.query('SELECT * FROM about LIMIT 1');
        return rows[0] || null;
    },
    create: async (content) => {
        const [result] = await db.query('INSERT INTO about (content) VALUES (?)', [content]);
        return result;
    },
    update: async (id, content) => {
        const [result] = await db.query('UPDATE about SET content = ? WHERE id = ?', [content, id]);
        return result;
    }
};

module.exports = AboutModel;
