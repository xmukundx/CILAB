const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authenticate = require('../middleware/auth');
const loginRateLimiter = require('../middleware/rateLimiter');

router.post('/login', loginRateLimiter, authController.login);
router.get('/verify', authenticate, authController.verify);
router.post('/logout', authController.logout);

module.exports = router;
