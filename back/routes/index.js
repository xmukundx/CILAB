const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const aboutRoutes = require('./aboutRoutes');
const highlightRoutes = require('./highlightRoutes');
const memberRoutes = require('./memberRoutes');
const publicationRoutes = require('./publicationRoutes');
const supervisorRoutes = require('./supervisorRoutes');
const uploadRoutes = require('./uploadRoutes');

router.use('/auth', authRoutes);
router.use('/about', aboutRoutes);
router.use('/highlights', highlightRoutes);
router.use('/members', memberRoutes);
router.use('/publications', publicationRoutes);
router.use('/supervisor', supervisorRoutes);
router.use('/upload', uploadRoutes);

module.exports = router;
