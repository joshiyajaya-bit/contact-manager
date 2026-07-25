import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Fallback in-memory users array if MongoDB is offline
let memoryUsers = [
  {
    _id: 'usr_demo_1',
    name: 'Alex Morgan',
    email: 'demo@contacthub.com',
    company: 'Apex Digital Solutions',
    title: 'Senior Product Lead',
    phone: '+1 (555) 234-5678',
    role: 'Admin',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    createdAt: new Date()
  },
  {
    _id: 'usr_demo_2',
    name: 'Sarah Jenkins',
    email: 'sarah.j@contacthub.com',
    company: 'Apex Digital Solutions',
    title: 'Operations Director',
    phone: '+1 (555) 876-5432',
    role: 'Manager',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    createdAt: new Date()
  }
];

// @route   GET /api/users
// @desc    Get all users from MongoDB
router.get('/', protect, async (req, res) => {
  try {
    try {
      const users = await User.find().select('-password').sort({ createdAt: -1 });
      return res.json({ success: true, count: users.length, users });
    } catch (dbErr) {
      console.warn('[MongoDB Fallback] Fetching users from memory store.');
      return res.json({ success: true, count: memoryUsers.length, users: memoryUsers });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/users
// @desc    Add / Create a new user in MongoDB
router.post('/', protect, async (req, res) => {
  try {
    const { name, email, password, company, title, phone, role, avatar, status } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required to add a user.'
      });
    }

    try {
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'A user with this email address already exists in MongoDB.'
        });
      }

      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        company: company || 'Personal Account',
        title: title || 'Member',
        phone: phone || '',
        role: role || 'Member',
        status: status || 'Active',
        avatar: avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
      });

      const userResponse = await User.findById(user._id).select('-password');

      return res.status(201).json({
        success: true,
        message: 'User successfully added and stored in MongoDB database!',
        user: userResponse
      });
    } catch (dbErr) {
      // Memory fallback
      const existsInMem = memoryUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existsInMem) {
        return res.status(400).json({ success: false, message: 'User with this email already exists.' });
      }

      const newUser = {
        _id: `usr_${Date.now()}`,
        name,
        email: email.toLowerCase(),
        company: company || 'Personal Account',
        title: title || 'Member',
        phone: phone || '',
        role: role || 'Member',
        status: status || 'Active',
        avatar: avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        createdAt: new Date()
      };
      memoryUsers.unshift(newUser);

      return res.status(201).json({
        success: true,
        message: 'User added to temporary memory fallback.',
        user: newUser
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/users/:id
// @desc    Update user details in MongoDB
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, email, company, title, phone, role, status, avatar } = req.body;
    const { id } = req.params;

    try {
      let user = await User.findById(id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found in MongoDB.' });
      }

      if (name) user.name = name;
      if (email) user.email = email.toLowerCase();
      if (company !== undefined) user.company = company;
      if (title !== undefined) user.title = title;
      if (phone !== undefined) user.phone = phone;
      if (role) user.role = role;
      if (status) user.status = status;
      if (avatar) user.avatar = avatar;

      await user.save();
      const updatedUser = await User.findById(id).select('-password');

      return res.json({
        success: true,
        message: 'User updated successfully in MongoDB database.',
        user: updatedUser
      });
    } catch (dbErr) {
      const index = memoryUsers.findIndex(u => u._id === id || u.id === id);
      if (index !== -1) {
        memoryUsers[index] = { ...memoryUsers[index], ...req.body };
        return res.json({ success: true, message: 'User updated in memory fallback.', user: memoryUsers[index] });
      }
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/users/:id
// @desc    Delete user document from MongoDB
router.delete('/:id', protect, async (req, res) => {
  try {
    const { id } = req.params;

    try {
      const user = await User.findByIdAndDelete(id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found in MongoDB.' });
      }
      return res.json({ success: true, message: 'User removed from MongoDB database.' });
    } catch (dbErr) {
      memoryUsers = memoryUsers.filter(u => u._id !== id && u.id !== id);
      return res.json({ success: true, message: 'User removed from memory store.' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
