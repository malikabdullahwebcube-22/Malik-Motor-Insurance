const express = require('express');
const Inquiry = require('../models/Inquiry');
const connectDB = require('../config/db');

const router = express.Router();

function requireAdmin(req, res, next) {
  const adminKey = process.env.ADMIN_KEY || 'malik-admin-2026';
  const provided = req.headers['x-admin-key'];
  if (!provided || provided !== adminKey) {
    return res.status(401).json({ error: 'Unauthorized: Invalid admin key' });
  }
  next();
}

// Public: Submit a new service inquiry
router.post('/', async (req, res) => {
  try {
    await connectDB();
    const { name, phone, service, vehicleType, vehicleNumber, message } = req.body;

    if (!name || !phone || !service) {
      return res.status(400).json({
        error: 'Name, phone number, and service selection are required.',
      });
    }

    const inquiry = await Inquiry.create({
      name,
      phone,
      service,
      vehicleType,
      vehicleNumber,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Your inquiry has been submitted successfully!',
      data: inquiry,
    });
  } catch (err) {
    console.error('Create inquiry error:', err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({
      error: 'Unable to save inquiry right now. Please contact us on WhatsApp.',
    });
  }
});

// Admin: List all inquiries
router.get('/', requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: inquiries });
  } catch (err) {
    console.error('Fetch inquiries error:', err);
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
});

// Admin: Update inquiry status
router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const { status } = req.body;
    if (!['Pending', 'In Progress', 'Completed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }

    res.json({ success: true, data: updated });
  } catch (err) {
    console.error('Update inquiry error:', err);
    res.status(500).json({ error: 'Failed to update inquiry' });
  }
});

// Admin: Delete inquiry
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    res.json({ success: true, message: 'Inquiry deleted' });
  } catch (err) {
    console.error('Delete inquiry error:', err);
    res.status(500).json({ error: 'Failed to delete inquiry' });
  }
});

module.exports = router;
