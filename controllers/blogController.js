const BlogModel = require('../models/blogModel');
const fs = require('fs');
const path = require('path');

class BlogController {
  // Create a new blog
  static createBlog(req, res) {
    try {
      const { title, content } = req.body;
      const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

      const blogData = {
        title,
        content,
        image: imagePath
      };

      const newBlog = BlogModel.createBlog(blogData);
      
      res.status(201).json({
        message: 'Blog created successfully',
        blog: newBlog
      });
    } catch (error) {
      console.error('Error creating blog:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to create blog'
      });
    }
  }

  // Get all blogs with optional search and pagination
  static getAllBlogs(req, res) {
    try {
      const { search, page, limit } = req.query;

      let blogs;

      if (search) {
        blogs = BlogModel.searchBlogsByTitle(search);
        return res.json({
          message: 'Blogs retrieved successfully',
          searchTerm: search,
          count: blogs.length,
          blogs
        });
      }

      if (page && limit) {
        const paginatedResult = BlogModel.getPaginatedBlogs(
          parseInt(page), 
          parseInt(limit)
        );
        return res.json({
          message: 'Blogs retrieved successfully',
          ...paginatedResult
        });
      }

      blogs = BlogModel.getAllBlogs();
      res.json({
        message: 'Blogs retrieved successfully',
        count: blogs.length,
        blogs
      });
    } catch (error) {
      console.error('Error getting blogs:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to retrieve blogs'
      });
    }
  }

  // Get a single blog by ID
  static getBlogById(req, res) {
    try {
      const { id } = req.params;
      const blog = BlogModel.getBlogById(id);

      if (!blog) {
        return res.status(404).json({
          error: 'Not Found',
          message: 'Blog not found'
        });
      }

      res.json({
        message: 'Blog retrieved successfully',
        blog
      });
    } catch (error) {
      console.error('Error getting blog by ID:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to retrieve blog'
      });
    }
  }

  // Update a blog
  static updateBlog(req, res) {
    try {
      const { id } = req.params;
      const { title, content } = req.body;
      
      const existingBlog = BlogModel.getBlogById(id);
      if (!existingBlog) {
        return res.status(404).json({
          error: 'Not Found',
          message: 'Blog not found'
        });
      }

      const updateData = { title, content };
      
      // If new image is uploaded, update image path
      if (req.file) {
        updateData.image = `/uploads/${req.file.filename}`;
        
        // Delete old image if it exists
        if (existingBlog.image) {
          const oldImagePath = path.join(__dirname, '..', existingBlog.image);
          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        }
      }

      const updatedBlog = BlogModel.updateBlog(id, updateData);
      
      res.json({
        message: 'Blog updated successfully',
        blog: updatedBlog
      });
    } catch (error) {
      console.error('Error updating blog:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to update blog'
      });
    }
  }

  // Delete a blog
  static deleteBlog(req, res) {
    try {
      const { id } = req.params;
      const deletedBlog = BlogModel.deleteBlog(id);

      if (!deletedBlog) {
        return res.status(404).json({
          error: 'Not Found',
          message: 'Blog not found'
        });
      }

      // Delete associated image file if it exists
      if (deletedBlog.image) {
        const imagePath = path.join(__dirname, '..', deletedBlog.image);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      }

      res.json({
        message: 'Blog deleted successfully',
        blog: deletedBlog
      });
    } catch (error) {
      console.error('Error deleting blog:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to delete blog'
      });
    }
  }
}

module.exports = BlogController;
