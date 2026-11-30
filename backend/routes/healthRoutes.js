const express = require('express');
const router = express.Router();

/**
 * @route   GET /api/health
 * @desc    Check server health status
 */
router.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

module.exports = router;
