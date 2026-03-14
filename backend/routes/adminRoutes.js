const express = require('express');
const { requireAuth, requireRole } = require('../middleware/auth');
const { getStats, seedDefaults } = require('../controllers/adminController');

const router = express.Router();

router.get('/stats', requireAuth, requireRole('admin'), getStats);
router.post('/seed', requireAuth, requireRole('admin'), seedDefaults);

module.exports = router;
