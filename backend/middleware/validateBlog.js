/**
 * Validates request payload for creating/updating a blog post.
 */
const validateBlog = (req, res, next) => {
  const { title, author, category, description, content } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || !title.trim()) {
    errors.push({ field: 'title', message: 'Title is required' });
  } else if (title.trim().length > 200) {
    errors.push({ field: 'title', message: 'Title cannot exceed 200 characters' });
  }

  if (!author || typeof author !== 'string' || !author.trim()) {
    errors.push({ field: 'author', message: 'Author is required' });
  } else if (author.trim().length > 100) {
    errors.push({ field: 'author', message: 'Author cannot exceed 100 characters' });
  }

  if (!category || typeof category !== 'string' || !category.trim()) {
    errors.push({ field: 'category', message: 'Category is required' });
  } else if (category.trim().length > 50) {
    errors.push({ field: 'category', message: 'Category cannot exceed 50 characters' });
  }

  if (!description || typeof description !== 'string' || !description.trim()) {
    errors.push({ field: 'description', message: 'Description is required' });
  } else if (description.trim().length > 500) {
    errors.push({ field: 'description', message: 'Description cannot exceed 500 characters' });
  }

  if (!content || typeof content !== 'string' || !content.trim()) {
    errors.push({ field: 'content', message: 'Content is required' });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  // Sanitize trimmed values
  req.body.title = title.trim();
  req.body.author = author.trim();
  req.body.category = category.trim();
  req.body.description = description.trim();
  req.body.content = content.trim();

  next();
};

module.exports = validateBlog;
