const PublicationModel = require('../models/publicationModel');

const getAll = async (req, res) => {
    try {
        const rows = await PublicationModel.getAll();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const create = async (req, res) => {
    const { title, authors, year, link } = req.body;
    try {
        await PublicationModel.create(title, authors, year, link);
        res.json({ message: 'Publication added successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const update = async (req, res) => {
    const { title, authors, year, link } = req.body;
    try {
        await PublicationModel.update(req.params.id, title, authors, year, link);
        res.json({ message: 'Publication updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const remove = async (req, res) => {
    try {
        await PublicationModel.delete(req.params.id);
        res.json({ message: 'Publication deleted' });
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
