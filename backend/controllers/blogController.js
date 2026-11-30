const Blog = require('../models/Blog');

/**
 * @route   GET /api/blogs
 * @desc    Get all blog posts with optional search and category filters
 */
const getAllBlogs = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.title = { $regex: search.trim(), $options: 'i' };
    }

    if (category && category.trim() && category.toLowerCase() !== 'all') {
      filter.category = { $regex: `^${category.trim()}$`, $options: 'i' };
    }

    const blogs = await Blog.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(blogs);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/blogs/:id
 * @desc    Get a single blog post by ID
 */
const getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }
    return res.status(200).json(blog);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/blogs
 * @desc    Create a new blog post
 */
const createBlog = async (req, res, next) => {
  try {
    const { title, author, category, description, content } = req.body;
    const newBlog = await Blog.create({
      title,
      author,
      category,
      description,
      content
    });
    return res.status(201).json(newBlog);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/blogs/:id
 * @desc    Update an existing blog post by ID
 */
const updateBlog = async (req, res, next) => {
  try {
    const { title, author, category, description, content } = req.body;
    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, author, category, description, content },
      { new: true, runValidators: true }
    );

    if (!updatedBlog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    return res.status(200).json(updatedBlog);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/blogs/:id
 * @desc    Delete a blog post by ID
 */
const deleteBlog = async (req, res, next) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);

    if (!deletedBlog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Blog post deleted successfully',
      id: req.params.id
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog
};
