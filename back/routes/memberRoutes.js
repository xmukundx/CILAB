const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');
const authenticate = require('../middleware/auth');

router.get('/', memberController.getAll);
router.post('/', authenticate, memberController.create);
router.put('/:id', authenticate, memberController.update);
router.delete('/:id', authenticate, memberController.delete);

module.exports = router;
