const mongoose = require('mongoose');

const societySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    enum: ['Communication Society', 'Computer Society', 'SIGHT', 'WIE']
  },
  description: {
    type: String,
    required: true
  },
  mission: {
    type: String,
    required: true
  },
  vision: {
    type: String,
    required: true
  },
  logo: {
    type: String,
    default: ''
  },
  bannerImage: {
    type: String,
    default: ''
  },
  chairperson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  viceChairperson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  secretary: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  treasurer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    position: {
      type: String,
      default: 'Member'
    },
    joinedDate: {
      type: Date,
      default: Date.now
    }
  }],
  events: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  }],
  publications: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Publication'
  }],
  achievements: [{
    title: String,
    description: String,
    date: Date,
    image: String,
    category: {
      type: String,
      enum: ['award', 'recognition', 'milestone', 'project']
    }
  }],
  gallery: [{
    image: String,
    caption: String,
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event'
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    uploadedDate: {
      type: Date,
      default: Date.now
    }
  }],
  socialLinks: {
    website: String,
    linkedin: String,
    twitter: String,
    instagram: String,
    facebook: String,
    github: String
  },
  contactInfo: {
    email: String,
    phone: String,
    office: String
  },
  resources: [{
    title: String,
    description: String,
    url: String,
    type: {
      type: String,
      enum: ['tutorial', 'documentation', 'tool', 'dataset', 'other']
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Society', societySchema);
