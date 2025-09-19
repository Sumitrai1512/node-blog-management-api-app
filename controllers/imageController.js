const fs = require('fs');
const path = require('path');

class ImageController {
  // Serve image files
  static serveImage(req, res) {
    try {
      const { filename } = req.params;
      const imagePath = path.join(__dirname, '..', 'uploads', filename);

      // Check if file exists
      if (!fs.existsSync(imagePath)) {
        return res.status(404).json({
          error: 'Not Found',
          message: 'Image not found'
        });
      }

      // Get file stats to check if it's a file
      const stats = fs.statSync(imagePath);
      if (!stats.isFile()) {
        return res.status(404).json({
          error: 'Not Found',
          message: 'Image not found'
        });
      }

      // Set appropriate content type based on file extension
      const ext = path.extname(filename).toLowerCase();
      const contentTypes = {
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.gif': 'image/gif'
      };

      const contentType = contentTypes[ext] || 'application/octet-stream';
      
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=31557600'); // 1 year cache
      
      // Stream the file
      const fileStream = fs.createReadStream(imagePath);
      fileStream.pipe(res);
      
    } catch (error) {
      console.error('Error serving image:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to serve image'
      });
    }
  }
}

module.exports = ImageController;
