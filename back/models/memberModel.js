const db = require('../db');

const MemberModel = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM members ORDER BY id ASC');
        return rows;
    },
    create: async (name, role, bio, image_url) => {
        const [result] = await db.query('INSERT INTO members (name, role, bio, image_url) VALUES (?, ?, ?, ?)', [name, role, bio, image_url]);
        return result;
    },
    update: async (id, name, role, bio, image_url) => {
        const [result] = await db.query('UPDATE members SET name=?, role=?, bio=?, image_url=? WHERE id=?', [name, role, bio, image_url, id]);
        return result;
    },
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM members WHERE id=?', [id]);
        return result;
    }
};

module.exports = MemberModel;
