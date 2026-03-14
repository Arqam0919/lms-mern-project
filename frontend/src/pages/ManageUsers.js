import React, { useEffect, useState } from 'react';
import { deleteUser, fetchUsers, updateUser } from '../services/userService';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editingUserId, setEditingUserId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', role: 'student', password: '' });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await fetchUsers();
        setUsers(data.users || []);
        setError('');
      } catch (e) {
        setError('Unable to load users');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((user) => user._id !== id));
      setMessage('User deleted');
      setError('');
    } catch (e) {
      setMessage(e?.response?.data?.message || 'Failed to delete user');
    }
  };

  const startEdit = (user) => {
    setEditingUserId(user._id);
    setEditForm({
      name: user.name,
      email: user.email,
      role: user.role,
      password: '',
    });
    setMessage('');
    setError('');
  };

  const cancelEdit = () => {
    setEditingUserId(null);
    setEditForm({ name: '', email: '', role: 'student', password: '' });
    setError('');
    setMessage('');
  };

  const handleSave = async (userId) => {
    try {
      const payload = {
        name: editForm.name,
        email: editForm.email,
        role: editForm.role,
      };
      if (editForm.password) {
        payload.password = editForm.password;
      }

      const { data } = await updateUser(userId, payload);
      setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, ...data.user } : u)));
      setMessage(`Updated user ${data.user.email}`);
      setError('');
      cancelEdit();
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to update user');
    }
  };

  return (
    <div className="container py-5">
      <h1>Manage Users</h1>
      {message && <div className="alert alert-info">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <p>Loading…</p>}
      {!loading && (
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isEditing = editingUserId === user._id;
                return (
                  <tr key={user._id}>
                    <td>
                      {isEditing ? (
                        <>
                          <input
                            className="form-control mb-1"
                            value={editForm.name}
                            onChange={(e) => setEditForm((prev) => ({ ...prev, name: e.target.value }))}
                          />
                          <input
                            type="password"
                            className="form-control"
                            placeholder="New password (optional)"
                            value={editForm.password}
                            onChange={(e) => setEditForm((prev) => ({ ...prev, password: e.target.value }))}
                          />
                        </>
                      ) : (
                        user.name
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          className="form-control"
                          value={editForm.email}
                          onChange={(e) => setEditForm((prev) => ({ ...prev, email: e.target.value }))}
                        />
                      ) : (
                        user.email
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <select
                          className="form-select"
                          value={editForm.role}
                          onChange={(e) => setEditForm((prev) => ({ ...prev, role: e.target.value }))}
                        >
                          <option value="student">Student</option>
                          <option value="instructor">Instructor</option>
                          <option value="admin">Admin</option>
                        </select>
                      ) : (
                        user.role
                      )}
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      {isEditing ? (
                        <>
                          <button className="btn btn-sm btn-success me-2" onClick={() => handleSave(user._id)}>
                            Save
                          </button>
                          <button className="btn btn-sm btn-secondary" onClick={cancelEdit}>
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(user)}>
                            Edit
                          </button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(user._id)}>
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
