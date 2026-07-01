const express = require('express');
const router = express.Router();
const highlightController = require('../controllers/highlightController');
const authenticate = require('../middleware/auth');

router.get('/', highlightController.getAll);
router.post('/', authenticate, highlightController.create);
router.put('/:id', authenticate, highlightController.update);
router.delete('/:id', authenticate, highlightController.delete);

module.exports = router;
