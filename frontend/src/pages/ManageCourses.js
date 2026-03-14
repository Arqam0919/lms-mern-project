import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { fetchCourses, deleteCourse } from '../services/courseService';

const ManageCourses = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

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

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await deleteCourse(id);
      setCourses((prev) => prev.filter((course) => course._id !== id));
      setMessage('Course deleted');
    } catch (e) {
      setMessage(e?.response?.data?.message || 'Failed to delete course');
    }
  };

  const filtered = courses.filter((course) => {
    if (user.role === 'admin') return true;
    return course.instructor?._id === user.id;
  });

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Manage Courses</h1>
        <Link to="/dashboard/create-course" className="btn btn-primary">
          Create Course
        </Link>
      </div>

      {message && <div className="alert alert-info">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {loading && <p>Loading…</p>}
      {!loading && !filtered.length && <p>No courses found.</p>}

      <div className="list-group">
        {filtered.map((course) => (
          <div className="list-group-item" key={course._id}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <h5>{course.title}</h5>
                <p className="mb-1">{course.description?.slice(0, 100)}...</p>
                <p className="mb-0 text-muted">
                  Instructor: {course.instructor?.name} | Category: {course.category}
                </p>
              </div>
              <div className="btn-group">
                <button className="btn btn-sm btn-outline-secondary" onClick={() => navigate(`/dashboard/edit-course/${course._id}`)}>
                  Edit
                </button>
                <button className="btn btn-sm btn-outline-secondary" onClick={() => navigate(`/dashboard/upload-lesson/${course._id}`)}>
                  Add Lesson
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(course._id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageCourses;
