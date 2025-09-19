const express = require('express');
const router = express.Router();
const ImageController = require('../controllers/imageController');

// Serve image files
router.get('/:filename', ImageController.serveImage);

module.exports = router;
