import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { fetchCourseById, deleteCourse } from '../services/courseService';
import { enroll } from '../services/enrollmentService';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await fetchCourseById(id);
        setCourse(data.course);
        setError('');
      } catch (e) {
        setError('Unable to load course');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleEnroll = async () => {
    setMessage('');
    try {
      await enroll(id);
      setMessage('Enrolled successfully!');
    } catch (e) {
      setMessage(e?.response?.data?.message || 'Enroll failed');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await deleteCourse(id);
      navigate('/courses');
    } catch (e) {
      setMessage(e?.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) return <div className="container py-5">Loading…</div>;

  if (error) return <div className="container py-5">{error}</div>;

  if (!course) return null;

  const isOwner = user && course.instructor?._id === user.id;
  const isAdmin = user?.role === 'admin';

  const getCourseImageUrl = () => {
    if (course.image) return course.image;

    const seed = encodeURIComponent(
      `${(course.category || 'tech').toLowerCase()}-${(course.title || 'course')}`.replace(/\s+/g, '-')
    );
    return `https://picsum.photos/seed/${seed}/900/450`;
  };

  const renderVideo = () => {
    if (!course.videoUrl) return null;

    const isYouTube = /youtube\.com|youtu\.be/.test(course.videoUrl);
    const isVimeo = /vimeo\.com/.test(course.videoUrl);
    const isMp4 = /\.mp4(\?|$)/.test(course.videoUrl);

    if (isYouTube) {
      const videoIdMatch = course.videoUrl.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
      const videoId = videoIdMatch ? videoIdMatch[1] : null;
      if (!videoId) return null;
      return (
        <div className="ratio ratio-16x9 mb-4">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title="Course video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    }

    if (isVimeo) {
      const videoIdMatch = course.videoUrl.match(/vimeo\.com\/(\d+)/);
      const videoId = videoIdMatch ? videoIdMatch[1] : null;
      if (!videoId) return null;
      return (
        <div className="ratio ratio-16x9 mb-4">
          <iframe
            src={`https://player.vimeo.com/video/${videoId}`}
            title="Course video"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    }

    if (isMp4) {
      return (
        <div className="mb-4">
          <video controls className="w-100 rounded">
            <source src={course.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div>
          <h1>{course.title}</h1>
          <p className="text-muted mb-1">{course.category}</p>
          <p className="mb-0">
            <strong>Instructor:</strong> {course.instructor?.name}
          </p>
        </div>
        {(isOwner || isAdmin) && (
          <div className="d-flex gap-2">
            <button className="btn btn-outline-secondary" onClick={() => navigate(`/dashboard/manage-courses`)}>
              Manage Courses
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        )}
      </div>

      <div className="mb-4">
        <img
          src={getCourseImageUrl()}
          alt={course.title}
          className="img-fluid rounded shadow-sm"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://via.placeholder.com/900x450?text=Course+Image';
          }}
        />
      </div>

      {renderVideo()}

      {message && <div className="alert alert-info">{message}</div>}

      <div className="mb-4">
        <h5>Description</h5>
        <p>{course.description}</p>
      </div>

      <div>
        <h5>Lessons</h5>
        {course.lessons?.length ? (
          <ul className="list-group">
            {course.lessons.map((lesson, idx) => (
              <li className="list-group-item" key={idx}>
                <strong>{lesson.title}</strong>
                <p className="mb-0 text-muted">{lesson.content?.slice(0, 120)}...</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">No lessons added yet.</p>
        )}
      </div>

      {user?.role === 'student' && (
        <button className="btn btn-primary mt-4" onClick={handleEnroll}>
          Enroll
        </button>
      )}
    </div>
  );
};


export default CourseDetail;
