const db = require('../db');

const PublicationModel = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM publications ORDER BY year DESC');
        return rows;
    },
    create: async (title, authors, year, link) => {
        const [result] = await db.query('INSERT INTO publications (title, authors, year, link) VALUES (?, ?, ?, ?)', [title, authors, year, link]);
        return result;
    },
    update: async (id, title, authors, year, link) => {
        const [result] = await db.query('UPDATE publications SET title=?, authors=?, year=?, link=? WHERE id=?', [title, authors, year, link, id]);
        return result;
    },
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM publications WHERE id=?', [id]);
        return result;
    }
};

module.exports = PublicationModel;
