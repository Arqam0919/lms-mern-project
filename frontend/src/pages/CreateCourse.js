import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCourse } from '../services/courseService';

const CreateCourse = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    videoUrl: '',
    image: '',
    imageBase64: '',
  });
  const [message, setMessage] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'image' ? { imageBase64: '' } : {}),
    }));
  };

  const onImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, imageBase64: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      await createCourse(form);
      navigate('/dashboard/manage-courses');
    } catch (e) {
      setMessage(e?.response?.data?.message || 'Failed to create course');
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 600 }}>
      <h1>Create Course</h1>
      {message && <div className="alert alert-danger">{message}</div>}
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input className="form-control" name="title" value={form.title} onChange={onChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea className="form-control" name="description" value={form.description} onChange={onChange} required rows={4} />
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Category</label>
            <input className="form-control" name="category" value={form.category} onChange={onChange} />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Price</label>
            <input
              className="form-control"
              name="price"
              type="number"
              min="0"
              value={form.price}
              onChange={onChange}
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Intro Video URL (YouTube/Vimeo)</label>
          <input className="form-control" name="videoUrl" value={form.videoUrl} onChange={onChange} placeholder="https://" />
        </div>

        <div className="mb-3">
          <label className="form-label">Image URL (optional)</label>
          <input
            className="form-control"
            name="image"
            value={form.image}
            onChange={onChange}
            placeholder="https://example.com/course-image.jpg"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Or upload an image</label>
          <input className="form-control" type="file" accept="image/*" onChange={onImageChange} />
          {form.imageBase64 && (
            <div className="mt-2">
              <img src={form.imageBase64} alt="Preview" className="img-fluid rounded" />
            </div>
          )}
        </div>

        <button className="btn btn-primary">Create</button>
      </form>
    </div>
  );
};

export default CreateCourse;
