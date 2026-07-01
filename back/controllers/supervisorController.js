const SupervisorModel = require('../models/supervisorModel');

const getSupervisor = async (req, res) => {
    try {
        const row = await SupervisorModel.getSupervisor();
        if (!row) {
            return res.json({ name: '', bio: '', contact_email: '', image_url: '' });
        }
        res.json(row);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const updateSupervisor = async (req, res) => {
    const { name, bio, contact_email, image_url } = req.body;
    try {
        const row = await SupervisorModel.getSupervisor();
        if (!row) {
            await SupervisorModel.create(name, bio, contact_email, image_url);
        } else {
            await SupervisorModel.update(row.id, name, bio, contact_email, image_url);
        }
        res.json({ message: 'Supervisor details updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getSupervisor,
    updateSupervisor
};
