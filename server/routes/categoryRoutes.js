import express from 'express';
import Category from '../models/Category.js';
import { protect } from '../middleware/authMiddleware.js';
import { DEFAULT_CATEGORIES } from '../../src/data/initialData.js';

const router = express.Router();

let memoryCategories = [...DEFAULT_CATEGORIES];

// Helper to seed default categories for a user if none exist
const ensureUserCategories = async (userId) => {
  try {
    let categories = await Category.find({ user: userId });
    if (categories.length === 0) {
      const defaultToInsert = DEFAULT_CATEGORIES.map(cat => ({
        user: userId,
        name: cat.name,
        color: cat.color,
        icon: cat.icon,
        description: cat.description
      }));
      categories = await Category.insertMany(defaultToInsert);
    }
    return categories;
  } catch (err) {
    return memoryCategories;
  }
};

// @route   GET /api/categories
// @desc    Get user categories (Auto-seeds default categories for new users)
router.get('/', protect, async (req, res) => {
  try {
    const categories = await ensureUserCategories(req.user.id);
    return res.json({ success: true, categories });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/categories
// @desc    Create new custom category for logged-in user
router.post('/', protect, async (req, res) => {
  try {
    const { name, color, icon, description } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    try {
      const newCat = await Category.create({
        user: req.user.id,
        name,
        color: color || '#3b82f6',
        icon: icon || 'Folder',
        description: description || ''
      });
      return res.status(201).json({ success: true, category: newCat });
    } catch (dbErr) {
      const newCat = {
        id: `cat_${Date.now()}`,
        name,
        color: color || '#3b82f6',
        icon: icon || 'Folder',
        description: description || ''
      };
      memoryCategories.push(newCat);
      return res.status(201).json({ success: true, category: newCat });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/categories/:id
// @desc    Update category
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, color, description } = req.body;
    try {
      const cat = await Category.findOneAndUpdate(
        { _id: req.params.id, user: req.user.id },
        { name, color, description },
        { new: true }
      );
      if (cat) return res.json({ success: true, category: cat });
    } catch (e) {
      const idx = memoryCategories.findIndex(c => c.id === req.params.id);
      if (idx !== -1) {
        memoryCategories[idx] = { ...memoryCategories[idx], ...req.body };
        return res.json({ success: true, category: memoryCategories[idx] });
      }
    }
    return res.status(404).json({ success: false, message: 'Category not found' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/categories/:id
// @desc    Delete custom category
router.delete('/:id', protect, async (req, res) => {
  try {
    try {
      await Category.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    } catch (e) {
      memoryCategories = memoryCategories.filter(c => c.id !== req.params.id);
    }
    return res.json({ success: true, message: 'Category deleted' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
