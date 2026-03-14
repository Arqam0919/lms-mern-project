const express = require('express');
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  addLesson,
} = require('../controllers/courseController');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post('/', requireAuth, requireRole('instructor', 'admin'), createCourse);
router.put('/:id', requireAuth, requireRole('instructor', 'admin'), updateCourse);
router.post('/:id/lessons', requireAuth, requireRole('instructor', 'admin'), addLesson);
router.delete('/:id', requireAuth, requireRole('instructor', 'admin'), deleteCourse);

module.exports = router;
