const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['event', 'publication', 'achievement', 'announcement', 'reminder', 'system'],
    required: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  recipients: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    isRead: {
      type: Boolean,
      default: false
    },
    readAt: Date,
    deliveryStatus: {
      email: {
        sent: { type: Boolean, default: false },
        delivered: { type: Boolean, default: false },
        error: String
      },
      push: {
        sent: { type: Boolean, default: false },
        delivered: { type: Boolean, default: false },
        error: String
      },
      inApp: {
        delivered: { type: Boolean, default: true }
      }
    }
  }],
  targetAudience: {
    type: String,
    enum: ['all', 'members', 'admins', 'society', 'custom'],
    default: 'all'
  },
  society: {
    type: String,
    enum: ['Communication Society', 'Computer Society', 'SIGHT', 'WIE']
  },
  relatedEvent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  },
  relatedPublication: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Publication'
  },
  actionUrl: String,
  actionText: String,
  image: String,
  scheduledFor: {
    type: Date,
    default: Date.now
  },
  expiresAt: Date,
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sentAt: Date,
  statistics: {
    totalSent: { type: Number, default: 0 },
    totalRead: { type: Number, default: 0 },
    emailsSent: { type: Number, default: 0 },
    pushSent: { type: Number, default: 0 },
    clickThrough: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Index for efficient queries
notificationSchema.index({ scheduledFor: 1, isActive: 1 });
notificationSchema.index({ 'recipients.user': 1, 'recipients.isRead': 1 });
notificationSchema.index({ type: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
