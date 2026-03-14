import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { fetchCourses } from '../services/courseService';

// Generate fallback image using Picsum (external, no local image collection)
const getCourseImage = (course) => {
  if (course.image) return course.image;

  const seed = encodeURIComponent(
    `${(course.category || 'tech').toLowerCase()}-${(course.title || 'course')}`.replace(/\s+/g, '-')
  );
  return `https://picsum.photos/seed/${seed}/600/400`;
};

// LocalStorage key for favorites
const FAVORITES_KEY = 'armdevFavorites';

// Load favorites from localStorage
const loadFavorites = () => {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

// Save favorites to localStorage
const saveFavorites = (favorites) => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // ignore
  }
};

const Courses = () => {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState(() => loadFavorites());
  const [search, setSearch] = useState('');

  // Filter courses based on search query
  const filteredCourses = courses.filter((course) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    const text = `${course.title || ''} ${course.description || ''} ${course.category || ''}`.toLowerCase();
    return text.includes(query);
  });

  // Fetch courses from API on mount
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await fetchCourses();
        setCourses(data.courses || []);
        setError('');
      } catch (e) {
        setError('Unable to load courses');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Toggle favorite status
  const toggleFavorite = (courseId) => {
    setFavorites((prev) => {
      const next = prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId];
      saveFavorites(next);
      return next;
    });
  };

  return (
    <div className="courses-page py-5">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
          <div>
            <h1 className="mb-1">Courses</h1>
            <p className="text-muted mb-0">Browse available classes and start learning today.</p>
          </div>

          {user && (user.role === 'instructor' || user.role === 'admin') && (
            <Link to="/dashboard/create-course" className="btn btn-primary mt-3 mt-md-0">
              Create Course
            </Link>
          )}
        </div>

        {loading && <p>Loading courses…</p>}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !courses.length && <p>No courses available yet.</p>}

        {(!loading && courses.length > 0) && (
          <div className="row mb-4">
            <div className="col-md-8 col-lg-6">
              <div className="input-group">
                <span className="input-group-text" id="search-addon">🔍</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="form-control"
                  placeholder="Search courses by title, category, or description"
                  aria-label="Search courses"
                  aria-describedby="search-addon"
                />
              </div>
            </div>
          </div>
        )}

        {!loading && !!courses.length && !filteredCourses.length && (
          <div className="alert alert-info">No courses match your search.</div>
        )}

        <div className="row">
          {filteredCourses.map((course) => (
            <div className="col-lg-4 col-md-6 mb-4" key={course._id}>
              <div className="course-card modern-course-card h-100 shadow-sm">
                {/* Image Section */}
                <div className="course-card__visual position-relative">
                  <img
                    src={getCourseImage(course)}
                    alt={course.title}
                    className="img-fluid w-100 h-100"
                    style={{ objectFit: 'cover', borderRadius: '0.5rem 0.5rem 0 0' }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Course+Image';
                    }}
                  />
                  <div className="course-card__top position-absolute top-0 start-0 p-2 w-100 d-flex justify-content-between">
                    <span className="badge bg-primary">{course.category || 'General'}</span>
                    <button
                      type="button"
                      className={`course-card__favorite btn btn-sm ${
                        favorites.includes(course._id) ? 'btn-danger' : 'btn-outline-light'
                      }`}
                      onClick={() => toggleFavorite(course._id)}
                      aria-label="Toggle favorite"
                    >
                      <span className="favorite-icon" aria-hidden="true">
                        {favorites.includes(course._id) ? '♥' : '♡'}
                      </span>
                    </button>
                  </div>
                  <div className="course-card__overlay position-absolute bottom-0 end-0 p-2">
                    <Link to={`/courses/${course._id}`} className="btn btn-light btn-sm">
                      View course
                    </Link>
                  </div>
                </div>

                {/* Course Content */}
                <div className="course-card__content p-4 d-flex flex-column">
                  <h5 className="mb-2">{course.title}</h5>
                  <p className="text-muted mb-3 flex-grow-1">{course.description?.slice(0, 100)}...</p>
                  <div className="d-flex align-items-center justify-content-between">
                    <small className="text-secondary">
                      {course.instructor?.name || 'Instructor'}
                    </small>
                    <small className="text-secondary">
                      {(course.lessons?.length ?? 0) > 0
                        ? `${course.lessons.length} lessons`
                        : 'No lessons yet'}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
