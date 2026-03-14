import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { addLesson, fetchCourseById } from '../services/courseService';

const UploadLesson = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [courseTitle, setCourseTitle] = useState('');
  const [form, setForm] = useState({ title: '', content: '', videoUrl: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchCourseById(id);
        setCourseTitle(data.course.title);
      } catch {
        setCourseTitle('');
      }
    };
    load();
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await addLesson(id, form);
      setMessage('Lesson added successfully');
      setForm({ title: '', content: '', videoUrl: '' });
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to add lesson');
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 600 }}>
      <h1>Upload Lesson</h1>
      {courseTitle && <p className="text-muted">Course: {courseTitle}</p>}

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Lesson Title</label>
          <input name="title" className="form-control" value={form.title} onChange={onChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Lesson Content</label>
          <textarea name="content" className="form-control" value={form.content} onChange={onChange} required rows={4} />
        </div>
        <div className="mb-3">
          <label className="form-label">Video URL (optional)</label>
          <input name="videoUrl" className="form-control" value={form.videoUrl} onChange={onChange} />
        </div>
        <button className="btn btn-primary">Add Lesson</button>
        <button type="button" className="btn btn-link" onClick={() => navigate('/dashboard/manage-courses')}>
          Back
        </button>
      </form>
    </div>
  );
};

export default UploadLesson;
