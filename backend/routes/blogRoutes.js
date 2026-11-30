const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');
const validateObjectId = require('../middleware/validateObjectId');
const validateBlog = require('../middleware/validateBlog');

// GET all blogs & POST a new blog
router.route('/')
  .get(blogController.getAllBlogs)
  .post(validateBlog, blogController.createBlog);

// GET, PUT, DELETE a single blog by ID
router.route('/:id')
  .get(validateObjectId, blogController.getBlogById)
  .put(validateObjectId, validateBlog, blogController.updateBlog)
  .delete(validateObjectId, blogController.deleteBlog);

module.exports = router;
