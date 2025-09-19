const express = require('express');
const path = require('path');
const blogRoutes = require('./routes/blogRoutes');
const imageRoutes = require('./routes/imageRoutes');
const requestLogger = require('./middlewares/requestLogger');

const app = express();
const PORT = process.env.PORT || 3000;

// Custom middleware - Request Logger (bonus feature)
app.use(requestLogger);

// Built-in middlewares
app.use(express.json()); // Parse JSON requests
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve static files from uploads directory

// Error handling middleware for multer
app.use((error, req, res, next) => {
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      error: 'File too large',
      message: 'File size should not exceed 5MB'
    });
  }
  
  if (error.message === 'Only image files (JPEG, PNG, GIF) are allowed') {
    return res.status(400).json({
      error: 'Invalid file type',
      message: error.message
    });
  }
  
  next(error);
});

// Routes
app.use('/blogs', blogRoutes);
app.use('/images', imageRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Blog Management API',
    version: '1.0.0',
    endpoints: {
      blogs: {
        'POST /blogs/create': 'Create a new blog (with optional image upload)',
        'GET /blogs': 'Get all blogs (supports ?search=term, ?page=1&limit=5)',
        'GET /blogs/:id': 'Get a single blog by ID',
        'PUT /blogs/:id': 'Update a blog (with optional image upload)',
        'DELETE /blogs/:id': 'Delete a blog'
      },
      images: {
        'GET /images/:filename': 'Serve image files or return 404 if not found'
      },
      static: {
        'GET /uploads/:filename': 'Direct access to uploaded files'
      }
    },
    features: [
      'MVC Architecture',
      'File-based storage (db.json)',
      'Image upload with multer',
      'Custom validation middleware',
      'Request logging',
      'Search blogs by title',
      'Pagination support',
      'Proper error handling'
    ]
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested endpoint does not exist',
    availableEndpoints: [
      'GET /',
      'POST /blogs/create',
      'GET /blogs',
      'GET /blogs/:id',
      'PUT /blogs/:id',
      'DELETE /blogs/:id',
      'GET /images/:filename'
    ]
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something went wrong on the server'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Blog Management API Server running on http://localhost:${PORT}`);
  console.log('📁 File storage: db.json');
  console.log('📸 Image uploads: uploads/ directory');
  console.log('🛠️  Architecture: MVC with Express.js');
  console.log('');
  console.log('Available endpoints:');
  console.log('- GET  / (API documentation)');
  console.log('- POST /blogs/create (Create blog with optional image)');
  console.log('- GET  /blogs (Get all blogs, supports search & pagination)');
  console.log('- GET  /blogs/:id (Get blog by ID)');
  console.log('- PUT  /blogs/:id (Update blog with optional image)');
  console.log('- DELETE /blogs/:id (Delete blog)');
  console.log('- GET  /images/:filename (Serve image or 404)');
  console.log('');
});
