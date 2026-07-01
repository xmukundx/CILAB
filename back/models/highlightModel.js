const db = require('../db');

const HighlightModel = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM highlights ORDER BY date DESC');
        return rows;
    },
    create: async (title, description, image_url, date) => {
        const [result] = await db.query('INSERT INTO highlights (title, description, image_url, date) VALUES (?, ?, ?, ?)', [title, description, image_url, date]);
        return result;
    },
    update: async (id, title, description, image_url, date) => {
        const [result] = await db.query('UPDATE highlights SET title=?, description=?, image_url=?, date=? WHERE id=?', [title, description, image_url, date, id]);
        return result;
    },
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM highlights WHERE id=?', [id]);
        return result;
    }
};

module.exports = HighlightModel;
