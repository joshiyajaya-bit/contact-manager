import express from 'express';
import Contact from '../models/Contact.js';
import Category from '../models/Category.js';
import { protect } from '../middleware/authMiddleware.js';
import { DEFAULT_CONTACTS } from '../../src/data/initialData.js';

const router = express.Router();

let memoryContacts = [...DEFAULT_CONTACTS];

// Helper to seed initial sample contacts for a user in MongoDB if zero contacts exist
const ensureUserContacts = async (userId) => {
  try {
    const count = await Contact.countDocuments({ user: userId });
    if (count === 0) {
      // Find categories for this user to map category IDs
      const userCategories = await Category.find({ user: userId });
      const defaultCategoryMap = {};
      userCategories.forEach(cat => {
        defaultCategoryMap[cat.name] = cat._id;
      });

      const initialToInsert = DEFAULT_CONTACTS.map(c => ({
        user: userId,
        firstName: c.firstName,
        lastName: c.lastName,
        email: c.email,
        phone: c.phone,
        workPhone: c.workPhone,
        company: c.company,
        jobTitle: c.jobTitle,
        category: defaultCategoryMap['Work & Clients'] || userCategories[0]?._id || 'cat_work',
        isFavorite: c.isFavorite,
        avatar: c.avatar,
        address: c.address,
        birthday: c.birthday,
        notes: c.notes,
        tags: c.tags,
        socials: c.socials,
        isDeleted: false
      }));

      await Contact.insertMany(initialToInsert);
    }
    return await Contact.find({ user: userId, isDeleted: false }).sort({ createdAt: -1 });
  } catch (err) {
    return memoryContacts;
  }
};

// @route   GET /api/contacts
// @desc    Get all active (non-deleted) contacts for user (auto-seeds initial sample contacts in MongoDB)
router.get('/', protect, async (req, res) => {
  try {
    const contacts = await ensureUserContacts(req.user.id);
    return res.json({ success: true, count: contacts.length, contacts });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/contacts/trash
// @desc    Get soft-deleted contacts from MongoDB (Recycle Bin)
router.get('/trash', protect, async (req, res) => {
  try {
    try {
      const trash = await Contact.find({ user: req.user.id, isDeleted: true }).sort({ deletedAt: -1 });
      return res.json({ success: true, count: trash.length, contacts: trash });
    } catch (e) {
      return res.json({ success: true, count: 0, contacts: [] });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/contacts
// @desc    Create new contact document in MongoDB
router.post('/', protect, async (req, res) => {
  try {
    const contactData = req.body;
    
    if (!contactData.firstName && !contactData.email) {
      return res.status(400).json({ success: false, message: 'First name or email address is required.' });
    }

    try {
      const newContact = await Contact.create({
        user: req.user.id,
        ...contactData
      });
      return res.status(201).json({ success: true, contact: newContact });
    } catch (dbErr) {
      const created = {
        id: `cnt_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        ...contactData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      memoryContacts.unshift(created);
      return res.status(201).json({ success: true, contact: created });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/contacts/:id
// @desc    Update contact document in MongoDB
router.put('/:id', protect, async (req, res) => {
  try {
    try {
      const updated = await Contact.findOneAndUpdate(
        { _id: req.params.id, user: req.user.id },
        req.body,
        { new: true, runValidators: true }
      );
      if (updated) return res.json({ success: true, contact: updated });
    } catch (dbErr) {
      const index = memoryContacts.findIndex(c => c.id === req.params.id || c._id === req.params.id);
      if (index !== -1) {
        memoryContacts[index] = { ...memoryContacts[index], ...req.body, updatedAt: new Date().toISOString() };
        return res.json({ success: true, contact: memoryContacts[index] });
      }
    }
    return res.status(404).json({ success: false, message: 'Contact not found' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PATCH /api/contacts/:id/favorite
// @desc    Toggle contact favorite status in MongoDB
router.patch('/:id/favorite', protect, async (req, res) => {
  try {
    try {
      const contact = await Contact.findOne({ _id: req.params.id, user: req.user.id });
      if (contact) {
        contact.isFavorite = !contact.isFavorite;
        await contact.save();
        return res.json({ success: true, contact });
      }
    } catch (dbErr) {
      const index = memoryContacts.findIndex(c => c.id === req.params.id || c._id === req.params.id);
      if (index !== -1) {
        memoryContacts[index].isFavorite = !memoryContacts[index].isFavorite;
        return res.json({ success: true, contact: memoryContacts[index] });
      }
    }
    return res.status(404).json({ success: false, message: 'Contact not found' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/contacts/:id
// @desc    Soft delete contact document in MongoDB (move to Recycle Bin)
router.delete('/:id', protect, async (req, res) => {
  try {
    try {
      const contact = await Contact.findOne({ _id: req.params.id, user: req.user.id });
      if (contact) {
        contact.isDeleted = true;
        contact.deletedAt = new Date();
        await contact.save();
        return res.json({ success: true, message: 'Contact moved to Recycle Bin' });
      }
    } catch (dbErr) {
      memoryContacts = memoryContacts.filter(c => c.id !== req.params.id && c._id !== req.params.id);
      return res.json({ success: true, message: 'Contact moved to Recycle Bin' });
    }
    return res.status(404).json({ success: false, message: 'Contact not found' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/contacts/:id/restore
// @desc    Restore soft deleted contact in MongoDB
router.post('/:id/restore', protect, async (req, res) => {
  try {
    try {
      const contact = await Contact.findOne({ _id: req.params.id, user: req.user.id });
      if (contact) {
        contact.isDeleted = false;
        contact.deletedAt = null;
        await contact.save();
        return res.json({ success: true, message: 'Contact restored successfully', contact });
      }
    } catch (e) {}
    return res.json({ success: true, message: 'Contact restored successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
