const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'data.json');

let db = {
  users: [],
  courses: [],
  enrollments: [],
};

const ensureDbLoaded = () => {
  if (db._loaded) return;
  try {
    if (fs.existsSync(dbPath)) {
      const raw = fs.readFileSync(dbPath, 'utf-8');
      db = JSON.parse(raw);
    }
  } catch (err) {
    console.warn('Could not read existing database file:', err.message);
  }

  db.users = db.users || [];
  db.courses = db.courses || [];
  db.enrollments = db.enrollments || [];
  db._loaded = true;
};

const persist = () => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist database:', err.message);
  }
};

const generateId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

/* Users */
const getUsers = () => {
  ensureDbLoaded();
  return db.users.map((u) => ({ ...u }));
};

const getUserById = (id) => {
  ensureDbLoaded();
  return db.users.find((u) => u.id === id) || null;
};

const getUserByEmail = (email) => {
  ensureDbLoaded();
  return db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase()) || null;
};

const createUser = (user) => {
  ensureDbLoaded();
  const toSave = { ...user, id: generateId(), createdAt: new Date().toISOString() };
  db.users.unshift(toSave);
  persist();
  return toSave;
};

const updateUserRole = (id, role) => {
  ensureDbLoaded();
  const user = getUserById(id);
  if (!user) return null;
  user.role = role;
  persist();
  return user;
};

const updateUser = (id, updates) => {
  ensureDbLoaded();
  const user = getUserById(id);
  if (!user) return null;
  Object.assign(user, updates);
  persist();
  return user;
};

const deleteUser = (id) => {
  ensureDbLoaded();
  const before = db.users.length;
  db.users = db.users.filter((u) => u.id !== id);
  const deleted = before !== db.users.length;
  if (deleted) persist();
  return deleted;
};

/* Courses */
const getCourses = () => {
  ensureDbLoaded();
  return db.courses.map((c) => ({ ...c }));
};

const getCourseById = (id) => {
  ensureDbLoaded();
  return db.courses.find((c) => c.id === id) || null;
};

const createCourse = (course) => {
  ensureDbLoaded();
  const toSave = { ...course, id: generateId(), lessons: course.lessons || [], createdAt: new Date().toISOString() };
  db.courses.unshift(toSave);
  persist();
  return toSave;
};

const updateCourse = (id, updates) => {
  ensureDbLoaded();
  const course = getCourseById(id);
  if (!course) return null;
  Object.assign(course, updates);
  persist();
  return course;
};

const deleteCourse = (id) => {
  ensureDbLoaded();
  const before = db.courses.length;
  db.courses = db.courses.filter((c) => c.id !== id);
  const deleted = before !== db.courses.length;
  if (deleted) persist();
  return deleted;
};

const addLessonToCourse = (courseId, lesson) => {
  ensureDbLoaded();
  const course = getCourseById(courseId);
  if (!course) return null;
  const newLesson = { ...lesson, id: generateId(), createdAt: new Date().toISOString() };
  course.lessons = course.lessons || [];
  course.lessons.push(newLesson);
  persist();
  return course;
};

/* Enrollments */
const getEnrollmentsByStudentId = (studentId) => {
  ensureDbLoaded();
  return db.enrollments.filter((en) => en.studentId === studentId);
};

const getEnrollment = (studentId, courseId) => {
  ensureDbLoaded();
  return db.enrollments.find((en) => en.studentId === studentId && en.courseId === courseId) || null;
};

const createEnrollment = (studentId, courseId) => {
  ensureDbLoaded();
  const enrollment = {
    id: generateId(),
    studentId,
    courseId,
    progress: 0,
    createdAt: new Date().toISOString(),
  };
  db.enrollments.unshift(enrollment);
  persist();
  return enrollment;
};

const getEnrollments = () => {
  ensureDbLoaded();
  return db.enrollments.map((en) => ({ ...en }));
};

module.exports = {
  getUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUserRole,
  updateUser,
  deleteUser,
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  addLessonToCourse,
  getEnrollmentsByStudentId,
  getEnrollment,
  getEnrollments,
  createEnrollment,
  ensureDbLoaded,
};
