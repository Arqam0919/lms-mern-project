import React, { useEffect, useState } from 'react';
import { fetchUsers } from '../services/userService';
import { fetchCourses } from '../services/courseService';
import { fetchAdminStats } from '../services/adminService';

const Analytics = () => {
  const [stats, setStats] = useState({ users: 0, courses: 0, activeStudents: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [usersResponse, coursesResponse, statsResponse] = await Promise.all([
          fetchUsers(),
          fetchCourses(),
          fetchAdminStats(),
        ]);

        setStats({
          users: (usersResponse.data?.users || []).length,
          courses: (coursesResponse.data?.courses || []).length,
          activeStudents: statsResponse.data?.activeStudents || 0,
        });
        setError('');
      } catch (e) {
        setError('Unable to load analytics');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="container py-5">
      <h1>Analytics</h1>
      {loading && <p>Loading…</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && (
        <div className="row">
          <div className="col-md-4">
            <div className="card text-white bg-primary mb-3">
              <div className="card-body">
                <h5 className="card-title">Users</h5>
                <p className="card-text display-4">{stats.users}</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-success mb-3">
              <div className="card-body">
                <h5 className="card-title">Courses</h5>
                <p className="card-text display-4">{stats.courses}</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-warning mb-3">
              <div className="card-body">
                <h5 className="card-title">Active Students</h5>
                <p className="card-text display-4">{stats.activeStudents}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;
