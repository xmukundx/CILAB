const MemberModel = require('../models/memberModel');

const getAll = async (req, res) => {
    try {
        const rows = await MemberModel.getAll();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const create = async (req, res) => {
    const { name, role, bio, image_url } = req.body;
    try {
        await MemberModel.create(name, role, bio, image_url);
        res.json({ message: 'Member added successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const update = async (req, res) => {
    const { name, role, bio, image_url } = req.body;
    try {
        await MemberModel.update(req.params.id, name, role, bio, image_url);
        res.json({ message: 'Member updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const remove = async (req, res) => {
    try {
        await MemberModel.delete(req.params.id);
        res.json({ message: 'Member deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getAll,
    create,
    update,
    delete: remove
};
