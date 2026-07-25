import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { protect, generateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Mock fallback user storage if MongoDB is offline
const memoryUsers = [];

// @route   POST /api/auth/register
// @desc    Register a new user account
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, company, title, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }

    try {
      const userExists = await User.findOne({ email: email.toLowerCase() });
      if (userExists) {
        return res.status(400).json({ success: false, message: 'An account with this email address already exists.' });
      }

      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        company: company || 'Personal Account',
        title: title || 'Member',
        phone: phone || ''
      });

      const token = generateToken(user._id, user.email, user.name);
      return res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          company: user.company,
          title: user.title,
          phone: user.phone,
          avatar: user.avatar,
          createdAt: user.createdAt
        }
      });
    } catch (dbErr) {
      // Memory fallback
      const existingMem = memoryUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existingMem) {
        return res.status(400).json({ success: false, message: 'User already exists.' });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        id: `usr_${Date.now()}`,
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        company: company || 'Personal Account',
        title: title || 'Member',
        phone: phone || '',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        createdAt: new Date()
      };
      memoryUsers.push(newUser);
      const token = generateToken(newUser.id, newUser.email, newUser.name);
      return res.status(201).json({ success: true, token, user: newUser });
    }

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get JWT token
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please enter both email and password.' });
    }

    // Demo account fast pass
    if (email.toLowerCase() === 'demo@contacthub.com' && password === 'password123') {
      const demoUser = {
        id: 'usr_demo_1',
        name: 'Alex Morgan',
        email: 'demo@contacthub.com',
        company: 'Apex Digital Solutions',
        title: 'Senior Product Lead',
        phone: '+1 (555) 234-5678',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        createdAt: '2026-01-15'
      };
      const token = generateToken(demoUser.id, demoUser.email, demoUser.name);
      return res.json({ success: true, token, user: demoUser });
    }

    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (user && (await user.matchPassword(password))) {
        const token = generateToken(user._id, user.email, user.name);
        return res.json({
          success: true,
          token,
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            company: user.company,
            title: user.title,
            phone: user.phone,
            avatar: user.avatar,
            createdAt: user.createdAt
          }
        });
      }
    } catch (e) {
      // Memory fallback check
      const memUser = memoryUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (memUser && (await bcrypt.compare(password, memUser.password))) {
        const token = generateToken(memUser.id, memUser.email, memUser.name);
        return res.json({ success: true, token, user: memUser });
      }
    }

    return res.status(401).json({ success: false, message: 'Invalid email or password credentials.' });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/auth/me
// @desc    Get logged in user profile
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (user) {
      return res.json({ success: true, user });
    }
    return res.json({
      success: true,
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        company: 'Apex Digital Solutions',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
