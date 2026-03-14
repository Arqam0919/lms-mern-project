import React, { useEffect, useState } from 'react';
import { getMyCourses } from '../services/enrollmentService';

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await getMyCourses();
        setCourses(data.courses || []);
        setError('');
      } catch (e) {
        setError('Unable to load your courses');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="container py-5">
      <h1>My Courses</h1>
      {loading && <p>Loading…</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !courses.length && <p>You have not enrolled in any courses yet.</p>}

      <div className="row">
        {courses.map(({ enrollmentId, course, progress }) => (
          <div className="col-md-6" key={enrollmentId}>
            <div className="card mb-3">
              <div className="card-body">
                <h5 className="card-title">{course.title}</h5>
                <p className="card-text">{course.description?.slice(0, 120)}...</p>
                <div className="mb-2">
                  <strong>Progress:</strong>
                  <div className="progress mt-1">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: `${progress}%` }}
                      aria-valuenow={progress}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      {progress}%
                    </div>
                  </div>
                </div>
                <p className="mb-0">
                  <strong>Instructor:</strong> {course.instructor?.name}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
