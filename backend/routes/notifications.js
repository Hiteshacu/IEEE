const express = require('express');
const Notification = require('../models/Notification');
const User = require('../models/User');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/notifications
// @desc    Get user notifications
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 20, unreadOnly = false } = req.query;

    const query = {
      'recipients.user': req.user._id,
      isActive: true
    };

    if (unreadOnly === 'true') {
      query['recipients.isRead'] = false;
    }

    const notifications = await Notification.find(query)
      .populate('createdBy', 'name profileImage')
      .populate('relatedEvent', 'title date venue')
      .populate('relatedPublication', 'title journal')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Map notifications to include user-specific read status
    const userNotifications = notifications.map(notification => {
      const userRecipient = notification.recipients.find(
        r => r.user.toString() === req.user._id.toString()
      );
      
      return {
        ...notification.toObject(),
        isRead: userRecipient?.isRead || false,
        readAt: userRecipient?.readAt,
        deliveryStatus: userRecipient?.deliveryStatus
      };
    });

    const total = await Notification.countDocuments(query);
    const unreadCount = await Notification.countDocuments({
      'recipients.user': req.user._id,
      'recipients.isRead': false,
      isActive: true
    });

    res.json({
      notifications: userNotifications,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
      unreadCount
    });
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/notifications/:id/read
// @desc    Mark notification as read
// @access  Private
router.put('/:id/read', auth, async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    const recipient = notification.recipients.find(
      r => r.user.toString() === req.user._id.toString()
    );

    if (!recipient) {
      return res.status(404).json({ message: 'Notification not found for this user' });
    }

    recipient.isRead = true;
    recipient.readAt = new Date();
    
    await notification.save();

    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    console.error('Mark notification read error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/notifications/read-all
// @desc    Mark all notifications as read
// @access  Private
router.put('/read-all', auth, async (req, res) => {
  try {
    await Notification.updateMany(
      { 'recipients.user': req.user._id },
      {
        $set: {
          'recipients.$.isRead': true,
          'recipients.$.readAt': new Date()
        }
      }
    );

    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    console.error('Mark all notifications read error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/notifications
// @desc    Create new notification
// @access  Private (Admin only)
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const {
      title,
      message,
      type,
      priority,
      targetAudience,
      society,
      relatedEvent,
      relatedPublication,
      actionUrl,
      actionText,
      image,
      scheduledFor,
      expiresAt
    } = req.body;

    // Determine recipients based on target audience
    let recipients = [];
    let users = [];

    switch (targetAudience) {
      case 'all':
        users = await User.find({ isActive: true });
        break;
      case 'members':
        users = await User.find({ role: 'member', isActive: true });
        break;
      case 'admins':
        users = await User.find({ role: 'admin', isActive: true });
        break;
      case 'society':
        if (society) {
          users = await User.find({ 
            societies: society, 
            isActive: true 
          });
        }
        break;
      case 'custom':
        // For custom audience, recipients should be provided in the request
        recipients = req.body.recipients || [];
        break;
    }

    if (targetAudience !== 'custom') {
      recipients = users.map(user => ({
        user: user._id,
        isRead: false,
        deliveryStatus: {
          email: { sent: false, delivered: false },
          push: { sent: false, delivered: false },
          inApp: { delivered: true }
        }
      }));
    }

    const notification = new Notification({
      title,
      message,
      type,
      priority: priority || 'medium',
      recipients,
      targetAudience,
      society,
      relatedEvent,
      relatedPublication,
      actionUrl,
      actionText,
      image,
      scheduledFor: scheduledFor || new Date(),
      expiresAt,
      createdBy: req.user._id,
      statistics: {
        totalSent: recipients.length,
        totalRead: 0,
        emailsSent: 0,
        pushSent: 0,
        clickThrough: 0
      }
    });

    await notification.save();

    // TODO: Implement actual email and push notification sending
    // This would involve integrating with Nodemailer and Firebase

    res.status(201).json({
      message: 'Notification created successfully',
      notification
    });
  } catch (error) {
    console.error('Create notification error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/notifications/admin
// @desc    Get all notifications (admin view)
// @access  Private (Admin only)
router.get('/admin', auth, adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, type, status } = req.query;

    const query = {};
    if (type && type !== 'all') query.type = type;
    if (status === 'active') query.isActive = true;
    if (status === 'inactive') query.isActive = false;

    const notifications = await Notification.find(query)
      .populate('createdBy', 'name email')
      .populate('relatedEvent', 'title date')
      .populate('relatedPublication', 'title')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Notification.countDocuments(query);

    res.json({
      notifications,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get admin notifications error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/notifications/:id
// @desc    Update notification
// @access  Private (Admin only)
router.put('/:id', auth, adminAuth, async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    const updateFields = { ...req.body };
    delete updateFields._id;
    delete updateFields.createdBy;
    delete updateFields.recipients;
    delete updateFields.statistics;

    const updatedNotification = await Notification.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Notification updated successfully',
      notification: updatedNotification
    });
  } catch (error) {
    console.error('Update notification error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/notifications/:id
// @desc    Delete notification
// @access  Private (Admin only)
router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    await Notification.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notification deleted successfully' });
  } catch (error) {
    console.error('Delete notification error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/notifications/stats
// @desc    Get notification statistics
// @access  Private (Admin only)
router.get('/admin/stats', auth, adminAuth, async (req, res) => {
  try {
    const totalNotifications = await Notification.countDocuments();
    const activeNotifications = await Notification.countDocuments({ isActive: true });
    
    const typeStats = await Notification.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    const priorityStats = await Notification.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    const deliveryStats = await Notification.aggregate([
      {
        $group: {
          _id: null,
          totalSent: { $sum: '$statistics.totalSent' },
          totalRead: { $sum: '$statistics.totalRead' },
          emailsSent: { $sum: '$statistics.emailsSent' },
          pushSent: { $sum: '$statistics.pushSent' },
          clickThrough: { $sum: '$statistics.clickThrough' }
        }
      }
    ]);

    res.json({
      total: totalNotifications,
      active: activeNotifications,
      byType: typeStats,
      byPriority: priorityStats,
      delivery: deliveryStats[0] || {
        totalSent: 0,
        totalRead: 0,
        emailsSent: 0,
        pushSent: 0,
        clickThrough: 0
      }
    });
  } catch (error) {
    console.error('Get notification stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
