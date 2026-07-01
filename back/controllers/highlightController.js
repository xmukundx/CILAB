const HighlightModel = require('../models/highlightModel');

const getAll = async (req, res) => {
    try {
        const rows = await HighlightModel.getAll();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const create = async (req, res) => {
    const { title, description, image_url, date } = req.body;
    try {
        await HighlightModel.create(title, description, image_url, date);
        res.json({ message: 'Highlight added successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const update = async (req, res) => {
    const { title, description, image_url, date } = req.body;
    try {
        await HighlightModel.update(req.params.id, title, description, image_url, date);
        res.json({ message: 'Highlight updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const remove = async (req, res) => {
    try {
        await HighlightModel.delete(req.params.id);
        res.json({ message: 'Highlight deleted' });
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
