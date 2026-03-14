const express = require('express');
const { enroll, getMyCourses } = require('../controllers/enrollmentController');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post('/', requireAuth, requireRole('student'), enroll);
router.get('/my-courses', requireAuth, requireRole('student'), getMyCourses);

module.exports = router;
