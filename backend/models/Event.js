const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  venue: {
    type: String,
    required: true
  },
  society: {
    type: String,
    enum: ['Communication Society', 'Computer Society', 'SIGHT', 'WIE', 'General'],
    default: 'General'
  },
  eventType: {
    type: String,
    enum: ['workshop', 'seminar', 'competition', 'meeting', 'conference', 'social'],
    required: true
  },
  photos: [{
    url: String,
    caption: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  organizers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  participants: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    registrationDate: {
      type: Date,
      default: Date.now
    },
    attended: {
      type: Boolean,
      default: false
    }
  }],
  maxParticipants: {
    type: Number,
    default: null
  },
  registrationDeadline: {
    type: Date,
    default: null
  },
  isRegistrationOpen: {
    type: Boolean,
    default: true
  },
  requirements: {
    type: String,
    default: ''
  },
  agenda: [{
    time: String,
    activity: String,
    speaker: String
  }],
  resources: [{
    name: String,
    url: String,
    type: {
      type: String,
      enum: ['pdf', 'link', 'video', 'other']
    }
  }],
  certificates: [{
    participant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    certificateUrl: String,
    issuedDate: {
      type: Date,
      default: Date.now
    }
  }],
  feedback: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
eventSchema.index({ date: 1, society: 1 });
eventSchema.index({ status: 1 });

module.exports = mongoose.model('Event', eventSchema);
