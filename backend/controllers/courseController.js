const store = require('../data/store');

const getDefaultCourseImage = ({ title = '', category = '' } = {}) => {
  const seed = encodeURIComponent(`${category.toLowerCase() || 'tech'}-${title || 'course'}`.replace(/\s+/g, '-'));
  return `https://picsum.photos/seed/${seed}/600/400`;
};

const populateCourse = (course) => {
  if (!course) return null;
  const instructor = store.getUserById(course.instructorId);
  return {
    _id: course.id,
    ...course,
    instructor: instructor
      ? { _id: instructor.id, id: instructor.id, name: instructor.name, email: instructor.email, role: instructor.role }
      : null,
  };
};

exports.getCourses = async (req, res) => {
  try {
    const courses = store.getCourses().map(populateCourse);
    res.json({ courses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch courses' });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = store.getCourseById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json({ course: populateCourse(course) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch course' });
  }
};

exports.createCourse = async (req, res) => {
  try {
    const { title, description, category, price, image, imageBase64, videoUrl } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const resolvedImage = image || (imageBase64 ? null : getDefaultCourseImage({ title, category }));

    const course = store.createCourse({
      title,
      description,
      category,
      price: Number(price) || 0,
      instructorId: req.user.id,
      image: resolvedImage,
      imageBase64: imageBase64 || null,
      videoUrl: videoUrl || null,
    });

    res.status(201).json({ course: populateCourse(course) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create course' });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const course = store.getCourseById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const isOwner = course.instructorId === req.user.id;
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this course' });
    }

    const { title, description, category, price, image, imageBase64, videoUrl } = req.body;

    const nextTitle = title || course.title;
    const nextCategory = category || course.category;
    const nextImage = image !== undefined ? image : course.image;
    const nextImageBase64 = imageBase64 !== undefined ? imageBase64 : course.imageBase64;
    const resolvedImage = nextImage || (nextImageBase64 ? null : getDefaultCourseImage({ title: nextTitle, category: nextCategory }));

    const updated = store.updateCourse(req.params.id, {
      title: nextTitle,
      description: description || course.description,
      category: nextCategory,
      price: price !== undefined ? Number(price) : course.price,
      image: resolvedImage,
      imageBase64: nextImageBase64,
      videoUrl: videoUrl !== undefined ? videoUrl : course.videoUrl,
    });

    res.json({ course: populateCourse(updated) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update course' });
  }
};

exports.addLesson = async (req, res) => {
  try {
    const course = store.getCourseById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const isOwner = course.instructorId === req.user.id;
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this course' });
    }

    const { title, content, videoUrl } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Lesson title and content are required' });
    }

    const updatedCourse = store.addLessonToCourse(req.params.id, { title, content, videoUrl });
    res.status(201).json({ course: populateCourse(updatedCourse) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to add lesson' });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = store.getCourseById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const isOwner = course.instructorId === req.user.id;
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this course' });
    }

    store.deleteCourse(req.params.id);
    res.json({ message: 'Course deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete course' });
  }
};
