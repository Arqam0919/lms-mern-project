const store = require('../data/store');
const seedDefaultData = require('../scripts/seedAdmin');

exports.getStats = async (req, res) => {
  try {
    const users = store.getUsers();
    const courses = store.getCourses();
    const enrollments = store.getEnrollments();

    const activeStudents = new Set(enrollments.map((en) => en.studentId)).size;

    res.json({
      totalUsers: users.length,
      totalCourses: courses.length,
      totalEnrollments: enrollments.length,
      activeStudents,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch admin stats' });
  }
};

exports.seedDefaults = async (req, res) => {
  try {
    await seedDefaultData();
    res.json({ message: 'Default admin/sample data seeded' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to seed default data' });
  }
};
