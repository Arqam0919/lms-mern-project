const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const store = require('../data/store');

dotenv.config();

const DEFAULT_ADMIN = {
  name: 'Admin',
  email: process.env.ADMIN_EMAIL || 'admin@arm.dev',
  password: process.env.ADMIN_PASSWORD || 'Admin@123',
  role: 'admin',
};

const SAMPLE_INSTRUCTOR = {
  name: 'Instructor',
  email: process.env.INSTRUCTOR_EMAIL || 'instructor@arm.dev',
  password: process.env.INSTRUCTOR_PASSWORD || 'Instructor@123',
  role: 'instructor',
};

const SAMPLE_STUDENT = {
  name: 'Student',
  email: process.env.STUDENT_EMAIL || 'student@arm.dev',
  password: process.env.STUDENT_PASSWORD || 'Student@123',
  role: 'student',
};

const makeImageUrl = (course) => {
  const seed = encodeURIComponent(`${(course.category || 'tech').toLowerCase()}-${course.title || 'course'}`.replace(/\s+/g, '-'));
  return `https://picsum.photos/seed/${seed}/600/400`;
};

const SAMPLE_COURSES = [
  {
    title: 'Introduction to Web Development',
    description: 'Learn HTML, CSS, and JavaScript to build responsive web applications.',
    category: 'Web Development',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    image: makeImageUrl({ title: 'Introduction to Web Development', category: 'Web Development' }),
  },
  {
    title: 'Node.js & Express Fundamentals',
    description: 'Build scalable backend applications using Node.js and Express.',
    category: 'Backend',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=U8XF6AFGqlc',
    image: makeImageUrl({ title: 'Node.js & Express Fundamentals', category: 'Backend' }),
  },
  {
    title: 'React for Beginners',
    description: 'Get started with React and build interactive user interfaces.',
    category: 'Frontend',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=Ke90Tje7VS0',
    image: makeImageUrl({ title: 'React for Beginners', category: 'Frontend' }),
  },
  {
    title: 'Python for Data Analysis',
    description: 'Use Python and pandas to analyze datasets and build visualizations.',
    category: 'Data Science',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=r-uOLxNrNk8',
    image: makeImageUrl({ title: 'Python for Data Analysis', category: 'Data Science' }),
  },
  {
    title: 'Full-Stack Project Workflow',
    description: 'Build, test, and deploy a full-stack project with modern tools.',
    category: 'Full Stack',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=7CqJlxBYj-M',
    image: makeImageUrl({ title: 'Full-Stack Project Workflow', category: 'Programming' }),
  },
  {
    title: 'MongoDB for Beginners',
    description: 'Learn how to use MongoDB and Mongoose for data persistence.',
    category: 'Database',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=-56x56UppqQ',
    image: makeImageUrl({ title: 'MongoDB for Beginners', category: 'Database' }),
  },
  {
    title: 'Authentication with JWT',
    description: 'Implement secure JWT authentication in your Node.js apps.',
    category: 'Security',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=7Q17ubqLfaM',
    image: makeImageUrl({ title: 'Authentication with JWT', category: 'Security' }),
  },
  {
    title: 'Responsive Design with Bootstrap',
    description: 'Use Bootstrap to build mobile-friendly user interfaces quickly.',
    category: 'UI/UX',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=5GcQtLDGXy8',
    image: makeImageUrl({ title: 'Responsive Design with Bootstrap', category: 'UI/UX' }),
  },
  {
    title: 'TypeScript Essentials',
    description: 'Add type safety and scalability to your JavaScript projects.',
    category: 'Programming',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=BwuLxPH8IDs',
    image: makeImageUrl({ title: 'TypeScript Essentials', category: 'Programming' }),
  },
  {
    title: 'REST API Best Practices',
    description: 'Design and build RESTful APIs with proper structure and standards.',
    category: 'Backend',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=Q-BpqyOT3a8',
    image: makeImageUrl({ title: 'REST API Best Practices', category: 'Backend' }),
  },
  {
    title: 'Deploying to Heroku & Vercel',
    description: 'Deploy a full-stack app to a cloud provider step-by-step.',
    category: 'Deployment',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=71wSzpLyW9k',
    image: makeImageUrl({ title: 'Deploying to Heroku & Vercel', category: 'Deployment' }),
  },
  {
    title: 'Testing with Jest',
    description: 'Write unit and integration tests for React and Node applications.',
    category: 'Testing',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=7r4xVDI2vho',
    image: makeImageUrl({ title: 'Testing with Jest', category: 'Testing' }),
  },
  {
    title: 'Docker for Developers',
    description: 'Containerize apps and run consistent environments locally.',
    category: 'DevOps',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=fqMOX6JJhGo',
    image: makeImageUrl({ title: 'Docker for Developers', category: 'DevOps' }),
  },
  {
    title: 'Intro to Cloud with AWS',
    description: 'Understand cloud concepts and deploy an app on AWS.',
    category: 'Cloud',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=ulprqHHWlng',
    image: makeImageUrl({ title: 'Intro to Cloud with AWS', category: 'Cloud' }),
  },
  {
    title: 'Modern CSS Animations',
    description: 'Make interfaces feel alive with CSS animations and transitions.',
    category: 'UI/UX',
    price: 0,
    videoUrl: 'https://www.youtube.com/watch?v=Edsxf_NBFrw',
    image: makeImageUrl({ title: 'Modern CSS Animations', category: 'UI/UX' }),
  },
];

async function seed() {
  store.ensureDbLoaded();

  let admin = store.getUserByEmail(DEFAULT_ADMIN.email);
  if (!admin) {
    const hashed = await bcrypt.hash(DEFAULT_ADMIN.password, 10);
    admin = store.createUser({
      name: DEFAULT_ADMIN.name,
      email: DEFAULT_ADMIN.email,
      password: hashed,
      role: DEFAULT_ADMIN.role,
    });
    console.log('Created admin user:');
    console.log(`  email: ${admin.email}`);
    console.log(`  password: ${DEFAULT_ADMIN.password}`);
  } else {
    console.log(`Admin user already exists: ${DEFAULT_ADMIN.email}`);
  }

  let instructor = store.getUserByEmail(SAMPLE_INSTRUCTOR.email);
  if (!instructor) {
    const hashed = await bcrypt.hash(SAMPLE_INSTRUCTOR.password, 10);
    instructor = store.createUser({
      name: SAMPLE_INSTRUCTOR.name,
      email: SAMPLE_INSTRUCTOR.email,
      password: hashed,
      role: SAMPLE_INSTRUCTOR.role,
    });
    console.log('Created instructor user:');
    console.log(`  email: ${instructor.email}`);
    console.log(`  password: ${SAMPLE_INSTRUCTOR.password}`);
  }

  let student = store.getUserByEmail(SAMPLE_STUDENT.email);
  if (!student) {
    const hashed = await bcrypt.hash(SAMPLE_STUDENT.password, 10);
    student = store.createUser({
      name: SAMPLE_STUDENT.name,
      email: SAMPLE_STUDENT.email,
      password: hashed,
      role: SAMPLE_STUDENT.role,
    });
    console.log('Created student user:');
    console.log(`  email: ${student.email}`);
    console.log(`  password: ${SAMPLE_STUDENT.password}`);
  }

  const existingCourses = store.getCourses();
  const existingTitles = new Set(existingCourses.map((c) => c.title));
  let added = 0;

  SAMPLE_COURSES.forEach((course) => {
    if (!existingTitles.has(course.title)) {
      store.createCourse({
        ...course,
        instructorId: admin.id,
      });
      added += 1;
    }
  });

  if (added > 0) {
    console.log(`Seeded ${added} new sample course${added === 1 ? '' : 's'} (instructor: ${admin.email}).`);
  } else {
    console.log(`All sample courses already exist (${SAMPLE_COURSES.length}).`);
  }

  // Backfill missing images so courses always show a visual when displayed in the UI.
  const allCourses = store.getCourses();
  allCourses.forEach((course) => {
    if (!course.image && !course.imageBase64) {
      store.updateCourse(course.id, { image: makeImageUrl(course) });
    }
  });
}

if (require.main === module) {
  seed()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = seed;
