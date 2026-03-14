import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div className="container py-5" style={{ maxWidth: 600 }}>
      <h1>Profile</h1>
      <div className="card">
        <div className="card-body">
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Role:</strong> {user.role}
          </p>
          <p>
            <small className="text-muted">Managed by the system. To change your role, ask an admin.</small>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
