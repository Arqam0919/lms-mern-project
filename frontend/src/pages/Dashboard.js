import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { fetchAdminStats, seedDefaultData } from '../services/adminService';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ totalUsers: '--', totalCourses: '--', activeStudents: '--' });
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState('');
  const [seedLoading, setSeedLoading] = useState(false);
  const [seedMessage, setSeedMessage] = useState('');

  // ✅ Log the user to the console
  console.log('Dashboard user:', user);

  useEffect(() => {
    if (!user || user.role !== 'admin') return;

    setStatsLoading(true);
    setStatsError('');

    fetchAdminStats()
      .then(({ data }) => {
        setStats({
          totalUsers: data.totalUsers,
          totalCourses: data.totalCourses,
          activeStudents: data.activeStudents,
        });
      })
      .catch(() => {
        setStatsError('Unable to load admin stats');
      })
      .finally(() => {
        setStatsLoading(false);
      });
  }, [user]);

  const handleSeedDefaults = async () => {
    setSeedLoading(true);
    setSeedMessage('');

    try {
      const { data } = await seedDefaultData();
      setSeedMessage(data.message || 'Defaults seeded');
      setStatsError('');
      // Refresh stats after seeding
      const { data: statsData } = await fetchAdminStats();
      setStats({
        totalUsers: statsData.totalUsers,
        totalCourses: statsData.totalCourses,
        activeStudents: statsData.activeStudents,
      });
    } catch (e) {
      setSeedMessage(e?.response?.data?.message || 'Failed to seed default data');
    } finally {
      setSeedLoading(false);
    }
  };

  // If no user, show login message
  if (!user) {
    return (
      <div className="container py-5">
        <h3>Please login to access the dashboard.</h3>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="mb-3">Dashboard</h1>
      <p className="lead">
        Welcome back, <strong>{user.name}</strong>! Select an option below.
      </p>

      {/* STUDENT DASHBOARD */}
      {user.role === 'student' && (
        <div className="row">
          <div className="col-md-4">
            <div className="card mb-3 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">My Courses</h5>
                <p className="card-text">See all the courses you're enrolled in.</p>
                <Link to="/dashboard/my-courses" className="btn btn-primary">
                  Go to My Courses
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card mb-3 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Profile</h5>
                <p className="card-text">View and update your profile details.</p>
                <Link to="/dashboard/profile" className="btn btn-primary">
                  View Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INSTRUCTOR DASHBOARD */}
      {user.role === 'instructor' && (
        <div className="row">
          <div className="col-md-4">
            <div className="card mb-3 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Create Course</h5>
                <p className="card-text">Add a new course for students.</p>
                <Link to="/dashboard/create-course" className="btn btn-primary">
                  Create Course
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card mb-3 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Manage Courses</h5>
                <p className="card-text">Edit or delete your courses.</p>
                <Link to="/dashboard/manage-courses" className="btn btn-primary">
                  Manage Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN DASHBOARD */}
      {user.role === 'admin' && (
        <>
          {statsError && <div className="alert alert-danger">{statsError}</div>}

          {/* Admin quick stats */}
          <div className="row mb-4">
            <div className="col-md-4">
              <div className="card text-center shadow-sm">
                <div className="card-body">
                  <h6 className="text-muted">Total Users</h6>
                  <h3>{statsLoading ? 'Loading…' : stats.totalUsers}</h3>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center shadow-sm">
                <div className="card-body">
                  <h6 className="text-muted">Total Courses</h6>
                  <h3>{statsLoading ? 'Loading…' : stats.totalCourses}</h3>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center shadow-sm">
                <div className="card-body">
                  <h6 className="text-muted">Active Students</h6>
                  <h3>{statsLoading ? 'Loading…' : stats.activeStudents}</h3>
                </div>
              </div>
            </div>
          </div>

          {/* Admin restore defaults */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="alert alert-info">
                <strong>Tip:</strong> If courses or users are deleted, click below to restore the sample data.
              </div>
              <button
                className="btn btn-outline-primary"
                disabled={seedLoading}
                onClick={handleSeedDefaults}
              >
                {seedLoading ? 'Restoring…' : 'Restore sample data'}
              </button>
              {seedMessage && <p className="mt-3 text-muted">{seedMessage}</p>}
            </div>
          </div>

          {/* Admin controls */}
          <div className="row">
            <div className="col-md-4">
              <div className="card mb-3 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Manage Users</h5>
                  <p className="card-text">View, edit or delete users from the platform.</p>
                  <Link to="/dashboard/manage-users" className="btn btn-primary">
                    Manage Users
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card mb-3 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Manage Courses</h5>
                  <p className="card-text">View, edit or remove any course.</p>
                  <Link to="/dashboard/manage-courses" className="btn btn-primary">
                    Manage Courses
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card mb-3 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Analytics</h5>
                  <p className="card-text">See platform usage metrics and reports.</p>
                  <Link to="/dashboard/analytics" className="btn btn-primary">
                    View Reports
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;