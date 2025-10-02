const mongoose = require('mongoose');

const publicationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  authors: [{
    name: {
      type: String,
      required: true
    },
    affiliation: String,
    isIEEEMember: {
      type: Boolean,
      default: false
    }
  }],
  abstract: {
    type: String,
    required: true
  },
  journal: {
    type: String,
    required: true
  },
  volume: String,
  issue: String,
  pages: String,
  publishedDate: {
    type: Date,
    required: true
  },
  doi: String,
  ieeeXploreUrl: String,
  pdfUrl: String,
  keywords: [String],
  category: {
    type: String,
    enum: ['journal', 'conference', 'magazine', 'book', 'thesis'],
    required: true
  },
  society: {
    type: String,
    enum: ['Communication Society', 'Computer Society', 'SIGHT', 'WIE', 'General'],
    default: 'General'
  },
  citations: {
    type: Number,
    default: 0
  },
  downloads: {
    type: Number,
    default: 0
  },
  tags: [String],
  isOpenAccess: {
    type: Boolean,
    default: false
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

// Index for efficient searches
publicationSchema.index({ title: 'text', abstract: 'text', keywords: 'text' });
publicationSchema.index({ publishedDate: -1 });
publicationSchema.index({ society: 1, category: 1 });

module.exports = mongoose.model('Publication', publicationSchema);
