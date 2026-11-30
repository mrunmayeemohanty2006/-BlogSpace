const mongoose = require('mongoose');

/**
 * Validates whether the provided ID param is a valid MongoDB ObjectId.
 */
const validateObjectId = (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid blog ID format'
    });
  }
  next();
};

module.exports = validateObjectId;
