const store = require('../data/store');

exports.getUsers = async (req, res) => {
  try {
    const users = store.getUsers().map((u) => ({
      _id: u.id,
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      createdAt: u.createdAt,
    }));
    res.json({ users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
};

const bcrypt = require('bcrypt');

const buildUserResponse = (user) => ({
  _id: user.id,
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role, password } = req.body;

    const user = store.getUserById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isAdmin = req.user.role === 'admin';
    const isSelf = req.user.id === id;

    // Only admins can update other users
    if (!isAdmin && !isSelf) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const updates = {};
    if (name) updates.name = name;
    if (email) updates.email = email;

    // Only admins can change roles
    if (role) {
      if (!isAdmin) {
        return res.status(403).json({ message: 'Cannot change role' });
      }
      if (!['student', 'instructor', 'admin'].includes(role)) {
        return res.status(400).json({ message: 'Invalid role' });
      }
      updates.role = role;
    }

    // Allow password change for self or admin
    if (password) {
      updates.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = store.updateUser(id, updates);
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user: buildUserResponse(updatedUser) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update user' });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent self-deletion (optional safety)
    if (req.user.id === id) {
      return res.status(400).json({ message: 'Cannot delete your own account' });
    }

    const deleted = store.deleteUser(id);
    if (!deleted) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete user' });
  }
};
