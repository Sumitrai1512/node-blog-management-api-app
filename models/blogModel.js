const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'db.json');

class BlogModel {
  // Read all blogs from db.json
  static getAllBlogs() {
    try {
      const data = fs.readFileSync(dbPath, 'utf8');
      return JSON.parse(data).blogs;
    } catch (error) {
      console.error('Error reading blogs:', error);
      return [];
    }
  }

  // Get blog by ID
  static getBlogById(id) {
    const blogs = this.getAllBlogs();
    return blogs.find(blog => blog.id === parseInt(id));
  }

  // Save blogs to db.json
  static saveBlogs(blogs) {
    try {
      const data = { blogs };
      fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error('Error saving blogs:', error);
      return false;
    }
  }

  // Create a new blog
  static createBlog(blogData) {
    const blogs = this.getAllBlogs();
    const newId = blogs.length > 0 ? Math.max(...blogs.map(b => b.id)) + 1 : 1;
    
    const newBlog = {
      id: newId,
      title: blogData.title,
      content: blogData.content,
      image: blogData.image || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    blogs.push(newBlog);
    this.saveBlogs(blogs);
    return newBlog;
  }

  // Update a blog
  static updateBlog(id, updateData) {
    const blogs = this.getAllBlogs();
    const blogIndex = blogs.findIndex(blog => blog.id === parseInt(id));
    
    if (blogIndex === -1) {
      return null;
    }

    blogs[blogIndex] = {
      ...blogs[blogIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    this.saveBlogs(blogs);
    return blogs[blogIndex];
  }

  // Delete a blog
  static deleteBlog(id) {
    const blogs = this.getAllBlogs();
    const blogIndex = blogs.findIndex(blog => blog.id === parseInt(id));
    
    if (blogIndex === -1) {
      return false;
    }

    const deletedBlog = blogs[blogIndex];
    blogs.splice(blogIndex, 1);
    this.saveBlogs(blogs);
    return deletedBlog;
  }

  // Search blogs by title (bonus feature)
  static searchBlogsByTitle(searchTerm) {
    const blogs = this.getAllBlogs();
    return blogs.filter(blog => 
      blog.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Get paginated blogs (bonus feature)
  static getPaginatedBlogs(page = 1, limit = 5) {
    const blogs = this.getAllBlogs();
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    return {
      blogs: blogs.slice(startIndex, endIndex),
      currentPage: page,
      totalPages: Math.ceil(blogs.length / limit),
      totalBlogs: blogs.length
    };
  }
}

module.exports = BlogModel;
