const express = require('express');
const router = express.Router();
const aboutController = require('../controllers/aboutController');
const authenticate = require('../middleware/auth');

router.get('/', aboutController.getAbout);
router.put('/', authenticate, aboutController.updateAbout);

module.exports = router;
