const express = require('express');
const router = express.Router();
const publicationController = require('../controllers/publicationController');
const authenticate = require('../middleware/auth');

router.get('/', publicationController.getAll);
router.post('/', authenticate, publicationController.create);
router.put('/:id', authenticate, publicationController.update);
router.delete('/:id', authenticate, publicationController.delete);

module.exports = router;
