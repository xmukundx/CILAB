const AboutModel = require('../models/aboutModel');

const getAbout = async (req, res) => {
    try {
        const row = await AboutModel.getAbout();
        if (!row) {
            return res.json({ content: '' });
        }
        res.json(row);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const updateAbout = async (req, res) => {
    const { content } = req.body;
    try {
        const row = await AboutModel.getAbout();
        if (!row) {
            await AboutModel.create(content);
        } else {
            await AboutModel.update(row.id, content);
        }
        res.json({ message: 'About content updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getAbout,
    updateAbout
};
