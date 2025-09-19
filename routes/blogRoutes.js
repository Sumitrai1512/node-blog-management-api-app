const express = require('express');
const router = express.Router();
const BlogController = require('../controllers/blogController');
const validateBlogMiddleware = require('../middlewares/validateBlog');
const upload = require('../middlewares/upload');

// Create a new blog (with optional image upload)
router.post('/create', upload.single('image'), validateBlogMiddleware, BlogController.createBlog);

// Get all blogs (supports search and pagination)
router.get('/', BlogController.getAllBlogs);

// Get a single blog by ID
router.get('/:id', BlogController.getBlogById);

// Update a blog (with optional image upload)
router.put('/:id', upload.single('image'), validateBlogMiddleware, BlogController.updateBlog);

// Delete a blog
router.delete('/:id', BlogController.deleteBlog);

module.exports = router;
