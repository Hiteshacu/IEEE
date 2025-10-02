const express = require('express');
const Publication = require('../models/Publication');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/publications
// @desc    Get all publications with pagination and filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      society,
      search,
      sortBy = 'publishedDate',
      sortOrder = 'desc'
    } = req.query;

    const query = { status: 'approved' };
    
    if (category && category !== 'all') query.category = category;
    if (society && society !== 'all') query.society = society;
    
    if (search) {
      query.$text = { $search: search };
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const publications = await Publication.find(query)
      .populate('uploadedBy', 'name email department')
      .populate('approvedBy', 'name email')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Publication.countDocuments(query);

    res.json({
      publications,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get publications error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/publications/:id
// @desc    Get single publication
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id)
      .populate('uploadedBy', 'name email department year profileImage')
      .populate('approvedBy', 'name email');

    if (!publication) {
      return res.status(404).json({ message: 'Publication not found' });
    }

    // Increment download count if PDF is accessed
    if (req.query.download === 'true') {
      publication.downloads += 1;
      await publication.save();
    }

    res.json(publication);
  } catch (error) {
    console.error('Get publication error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/publications
// @desc    Create new publication
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const {
      title,
      authors,
      abstract,
      journal,
      volume,
      issue,
      pages,
      publishedDate,
      doi,
      ieeeXploreUrl,
      pdfUrl,
      keywords,
      category,
      society,
      tags,
      isOpenAccess
    } = req.body;

    const publication = new Publication({
      title,
      authors,
      abstract,
      journal,
      volume,
      issue,
      pages,
      publishedDate,
      doi,
      ieeeXploreUrl,
      pdfUrl,
      keywords: keywords || [],
      category,
      society,
      tags: tags || [],
      isOpenAccess: isOpenAccess || false,
      uploadedBy: req.user._id,
      status: req.user.role === 'admin' ? 'approved' : 'pending'
    });

    await publication.save();
    await publication.populate('uploadedBy', 'name email department');

    res.status(201).json({
      message: 'Publication submitted successfully',
      publication
    });
  } catch (error) {
    console.error('Create publication error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/publications/:id
// @desc    Update publication
// @access  Private (Admin or Owner)
router.put('/:id', auth, async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id);
    if (!publication) {
      return res.status(404).json({ message: 'Publication not found' });
    }

    // Check if user is admin or owner
    if (req.user.role !== 'admin' && publication.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updateFields = { ...req.body };
    delete updateFields._id;
    delete updateFields.uploadedBy;
    delete updateFields.createdAt;
    delete updateFields.updatedAt;

    const updatedPublication = await Publication.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    ).populate('uploadedBy', 'name email department');

    res.json({
      message: 'Publication updated successfully',
      publication: updatedPublication
    });
  } catch (error) {
    console.error('Update publication error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/publications/:id
// @desc    Delete publication
// @access  Private (Admin only)
router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id);
    if (!publication) {
      return res.status(404).json({ message: 'Publication not found' });
    }

    await Publication.findByIdAndDelete(req.params.id);
    res.json({ message: 'Publication deleted successfully' });
  } catch (error) {
    console.error('Delete publication error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/publications/:id/approve
// @desc    Approve publication
// @access  Private (Admin only)
router.put('/:id/approve', auth, adminAuth, async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id);
    if (!publication) {
      return res.status(404).json({ message: 'Publication not found' });
    }

    publication.status = 'approved';
    publication.approvedBy = req.user._id;
    await publication.save();

    res.json({ message: 'Publication approved successfully' });
  } catch (error) {
    console.error('Approve publication error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/publications/:id/reject
// @desc    Reject publication
// @access  Private (Admin only)
router.put('/:id/reject', auth, adminAuth, async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id);
    if (!publication) {
      return res.status(404).json({ message: 'Publication not found' });
    }

    publication.status = 'rejected';
    await publication.save();

    res.json({ message: 'Publication rejected successfully' });
  } catch (error) {
    console.error('Reject publication error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/publications/pending
// @desc    Get pending publications
// @access  Private (Admin only)
router.get('/admin/pending', auth, adminAuth, async (req, res) => {
  try {
    const publications = await Publication.find({ status: 'pending' })
      .populate('uploadedBy', 'name email department year')
      .sort({ createdAt: -1 });

    res.json(publications);
  } catch (error) {
    console.error('Get pending publications error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/publications/stats
// @desc    Get publication statistics
// @access  Private (Admin only)
router.get('/admin/stats', auth, adminAuth, async (req, res) => {
  try {
    const stats = await Publication.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          approved: { $sum: { $cond: [{ $eq: ['$status', 'approved'] }, 1, 0] } },
          pending: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
          rejected: { $sum: { $cond: [{ $eq: ['$status', 'rejected'] }, 1, 0] } },
          totalDownloads: { $sum: '$downloads' },
          totalCitations: { $sum: '$citations' }
        }
      }
    ]);

    const categoryStats = await Publication.aggregate([
      { $match: { status: 'approved' } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    const societyStats = await Publication.aggregate([
      { $match: { status: 'approved' } },
      {
        $group: {
          _id: '$society',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      overall: stats[0] || {
        total: 0,
        approved: 0,
        pending: 0,
        rejected: 0,
        totalDownloads: 0,
        totalCitations: 0
      },
      byCategory: categoryStats,
      bySociety: societyStats
    });
  } catch (error) {
    console.error('Get publication stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
