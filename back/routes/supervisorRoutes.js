const express = require('express');
const router = express.Router();
const supervisorController = require('../controllers/supervisorController');
const authenticate = require('../middleware/auth');

router.get('/', supervisorController.getSupervisor);
router.put('/', authenticate, supervisorController.updateSupervisor);

module.exports = router;
