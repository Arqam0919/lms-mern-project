const store = require('../data/store');

exports.enroll = async (req, res) => {
  try {
    const { courseId } = req.body;
    if (!courseId) {
      return res.status(400).json({ message: 'courseId is required' });
    }

    const course = store.getCourseById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const existing = store.getEnrollment(req.user.id, courseId);
    if (existing) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    const enrollment = store.createEnrollment(req.user.id, courseId);
    res.status(201).json({ enrollment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to enroll' });
  }
};

exports.getMyCourses = async (req, res) => {
  try {
    const enrollments = store.getEnrollmentsByStudentId(req.user.id);

    const courses = enrollments.map((en) => {
      const course = store.getCourseById(en.courseId);
      const instructor = course ? store.getUserById(course.instructorId) : null;
      return {
        enrollmentId: en.id,
        progress: en.progress,
        enrolledAt: en.createdAt,
        course: course
          ? {
              ...course,
              instructor: instructor ? { id: instructor.id, name: instructor.name, email: instructor.email } : null,
            }
          : null,
      };
    });

    res.json({ courses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch enrolled courses' });
  }
};
