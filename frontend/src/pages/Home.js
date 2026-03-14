import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchCourses } from '../services/courseService';

const TYPING_PHRASES = [
  'Learn at your pace.',
  'Build real skills in JavaScript, Python, and more.',
  'Create, teach, and lead.',
  'Grow with ARM. DEV.',
];

const Home = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState('');
  const phrase = useMemo(() => TYPING_PHRASES[phraseIndex], [phraseIndex]);

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch courses
  useEffect(() => {
    let isMounted = true;

    const loadCourses = async () => {
      try {
        const response = await fetchCourses();
        const list = response.data?.courses || response.data || [];
        if (isMounted) setCourses(Array.isArray(list) ? list : []);
      } catch (err) {
        // ignore
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  // Typing effect
  useEffect(() => {
    let i = 0;
    const type = () => {
      setText(phrase.slice(0, i + 1));
      if (i < phrase.length) {
        i += 1;
        setTimeout(type, 80);
      }
    };
    type();

    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [phrase]);

  // Featured learning paths
  const featured = [
    {
      title: 'Build a React Web App',
      subtitle: 'A hands-on project you can launch today',
      image: '/feature-code.svg',
    },
    {
      title: 'Master Backend APIs',
      subtitle: 'Design secure, scalable endpoints with Node.js',
      image: '/feature-learning.svg',
    },
    {
      title: 'Community & Support',
      subtitle: 'Join other learners and share projects',
      image: '/feature-community.svg',
    },
  ];

  // Generate course image URL using a tech-related Unsplash query (external, no local assets)
  const getCourseImageUrl = (course) => {
    if (course.image) return course.image;

    const seed = encodeURIComponent(
      `${(course.category || 'tech').toLowerCase()}-${(course.title || 'course')}`.replace(/\s+/g, '-')
    );
    return `https://picsum.photos/seed/${seed}/600/400`;
  };

  // Free resources
  const resources = [
    { title: 'React Crash Course', videoId: 'w7ejDZ8SWv8', description: 'A free full-length React tutorial from YouTube.' },
    { title: 'Node.js Express API', videoId: 'Oe421EPjeBE', description: 'Build APIs with Node.js and Express (free tutorial).' },
    { title: 'Modern CSS Layouts', videoId: 'jV8B24rSN5o', description: 'Learn Flexbox and Grid with a hands-on project.' },
    { title: 'TypeScript for Beginners', videoId: 'WBPrJSw7yQA', description: 'Introduction to TypeScript and static typing in JavaScript.' },
    { title: 'Deploy a Node App', videoId: '71wSzpLyW9k', description: 'Deploy a Node.js app to production (Heroku / Render / Vercel).' },
    { title: 'REST API Best Practices', videoId: 'lsMQRaeKNDk', description: 'Design and build better APIs with real examples.' },
  ];

  return (
    <div className="home-hero py-5">
      <div className="container">
        {/* Hero Section */}
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="badge bg-white text-dark mb-3 d-inline-flex align-items-center gap-2">
              <img src="/armdev-logo.svg" width={28} height={28} alt="ARM.DEV" />
              <span className="fw-semibold">ARM.DEV</span>
            </div>

            <h1 className="display-5 fw-bold mb-3">
              <span className="text-white fw-bold">Build</span> real-world apps in web, mobile, and cloud.
            </h1>

            <p className="lead text-white-75">
              {text} Explore hands-on courses, projects, and tutorials designed to match real industry workflows.
            </p>

            <div className="d-flex flex-wrap gap-2 mt-4">
              <Link to="/courses" className="btn btn-primary btn-lg">Browse Courses</Link>
              <Link to="/register" className="btn btn-outline-light btn-lg">Get Started</Link>
            </div>
          </div>

          <div className="col-lg-6 mt-4 mt-lg-0">
            <div className="hero-card">
              <img
                src={`${process.env.PUBLIC_URL}/hero-illustration.svg`}
                alt="Hero Illustration"
                className="img-fluid w-100"
                style={{ objectFit: 'cover', borderRadius: '0.5rem' }}
              />
              <div className="hero-card__overlay">
                <h3 className="text-white">Learn, launch, and lead.</h3>
                <p className="text-white-50">
                  From authentication to deployment, build a full-stack app you can showcase today.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Section */}
        <div className="row mt-5">
          <div className="col-12">
            <h2 className="mb-4">Featured learning paths</h2>
            <p className="text-muted">Curated tracks to help you build real projects fast.</p>
          </div>
          {featured.map((item) => (
            <div className="col-md-4 mb-4" key={item.title}>
              <div className="featured-card h-100 shadow-sm">
                <img
                  src={item.image}
                  alt={item.title}
                  className="img-fluid w-100"
                  style={{ objectFit: 'cover', borderRadius: '0.5rem 0.5rem 0 0' }}
                />
                <div className="featured-card__body p-4">
                  <h5>{item.title}</h5>
                  <p className="text-muted mb-3">{item.subtitle}</p>
                  <Link to="/courses" className="btn btn-sm btn-outline-primary">Explore Courses</Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Popular Courses */}
        <div className="row mt-5">
          <div className="col-12">
            <h2 className="mb-4">Popular courses</h2>
            <p className="text-muted">Browse the most popular courses. New courses added frequently.</p>
          </div>

          {loading ? (
            <div className="col-12"><p className="text-muted">Loading courses...</p></div>
          ) : courses.length === 0 ? (
            <div className="col-12"><p className="text-muted">No courses available yet.</p></div>
          ) : (
            courses.slice(0, 6).map((course) => (
              <div className="col-md-6 col-lg-4 mb-4" key={course.id || course._id}>
                <div className="course-card modern-course-card h-100 shadow-sm">
                  <div className="course-card__visual position-relative">
                    <img
                      src={getCourseImageUrl(course)}
                      alt={course.title || 'Course'}
                      className="img-fluid w-100 h-100"
                      style={{ objectFit: 'cover', borderRadius: '0.5rem 0.5rem 0 0' }}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Course+Image';
                      }}
                    />
                    <div className="course-card__tag position-absolute top-0 start-0 p-2 d-flex gap-2">
                      <span className="badge bg-primary">{course.category || 'General'}</span>
                      <span className="badge bg-dark">{course.price === 0 ? 'Free' : `$${course.price}`}</span>
                    </div>
                    <div className="course-card__overlay position-absolute bottom-0 end-0 p-2">
                      <Link to={`/courses/${course.id || course._id}`} className="btn btn-sm btn-light">View course</Link>
                    </div>
                  </div>

                  <div className="course-card__content p-4 d-flex flex-column">
                    <h5 className="mb-2">{course.title}</h5>
                    <p className="text-muted mb-3 flex-grow-1">{course.description}</p>
                    <div className="d-flex align-items-center justify-content-between">
                      <small className="text-secondary">{course.instructor?.name || 'Instructor'}</small>
                      <small className="text-secondary">
                        {(course.lessons?.length ?? 0) > 0 ? `${course.lessons.length} lessons` : 'No lessons yet'}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Free Resources */}
        <div className="row mt-5">
          <div className="col-12">
            <h2 className="mb-4">Free resources</h2>
            <p className="text-muted">Watch our curated tutorials to learn core concepts quickly.</p>
          </div>

          {resources.map((item) => (
            <div className="col-md-6 col-lg-4 mb-4" key={item.videoId}>
              <div className="card border-0 shadow-sm">
                <div className="ratio ratio-16x9">
                  <iframe
                    src={`https://www.youtube.com/embed/${item.videoId}`}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text text-muted">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
