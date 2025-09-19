# Blog Management API

Blog Management API built with Node.js, Express, and MVC architecture. Features file-based storage, image uploads, and custom middlewares.

## Quick Start

```bash
npm install
npm run dev
```

Server runs on `http://localhost:3000`

## API Endpoints

- `POST /blogs/create` - Create blog (with optional image)
- `GET /blogs` - Get all blogs (supports ?search=term&page=1&limit=5)
- `GET /blogs/:id` - Get blog by ID
- `PUT /blogs/:id` - Update blog
- `DELETE /blogs/:id` - Delete blog
- `GET /images/:filename` - Serve image or return 404

## Example Usage

```bash
# Create blog
curl -X POST http://localhost:3000/blogs/create \
  -F "title=My Blog" \
  -F "content=Blog content here"

# Get all blogs
curl http://localhost:3000/blogs

# Search blogs
curl "http://localhost:3000/blogs?search=javascript"
```

## Features

- MVC Architecture with file-based storage (db.json)
- Image upload with multer (JPEG, PNG, GIF, max 5MB)
- Custom validation and request logging middlewares
- Search blogs by title and pagination support
- Comprehensive error handling
