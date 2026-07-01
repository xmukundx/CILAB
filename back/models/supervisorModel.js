const db = require('../db');

const SupervisorModel = {
    getSupervisor: async () => {
        const [rows] = await db.query('SELECT * FROM supervisor LIMIT 1');
        return rows[0] || null;
    },
    create: async (name, bio, contact_email, image_url) => {
        const [result] = await db.query('INSERT INTO supervisor (name, bio, contact_email, image_url) VALUES (?, ?, ?, ?)', [name, bio, contact_email, image_url]);
        return result;
    },
    update: async (id, name, bio, contact_email, image_url) => {
        const [result] = await db.query('UPDATE supervisor SET name = ?, bio = ?, contact_email = ?, image_url = ? WHERE id = ?', [name, bio, contact_email, image_url, id]);
        return result;
    }
};

module.exports = SupervisorModel;
