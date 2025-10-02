const express = require('express');
const Society = require('../models/Society');
const Event = require('../models/Event');
const Publication = require('../models/Publication');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/societies
// @desc    Get all societies
// @access  Public
router.get('/', async (req, res) => {
  try {
    const societies = await Society.find({ isActive: true })
      .populate('chairperson', 'name email profileImage position')
      .populate('viceChairperson', 'name email profileImage position')
      .populate('secretary', 'name email profileImage position')
      .populate('treasurer', 'name email profileImage position')
      .populate('members.user', 'name email profileImage department year');

    res.json(societies);
  } catch (error) {
    console.error('Get societies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/societies/:name
// @desc    Get single society by name
// @access  Public
router.get('/:name', async (req, res) => {
  try {
    const societyName = decodeURIComponent(req.params.name);
    
    const society = await Society.findOne({ name: societyName, isActive: true })
      .populate('chairperson', 'name email profileImage position bio department year')
      .populate('viceChairperson', 'name email profileImage position bio department year')
      .populate('secretary', 'name email profileImage position bio department year')
      .populate('treasurer', 'name email profileImage position bio department year')
      .populate('members.user', 'name email profileImage department year position bio')
      .populate('events')
      .populate('publications');

    if (!society) {
      return res.status(404).json({ message: 'Society not found' });
    }

    // Get recent events for this society
    const recentEvents = await Event.find({ 
      society: societyName,
      status: { $in: ['completed', 'upcoming'] }
    })
    .populate('organizers', 'name profileImage')
    .sort({ date: -1 })
    .limit(6);

    // Get recent publications for this society
    const recentPublications = await Publication.find({ 
      society: societyName,
      status: 'approved'
    })
    .populate('uploadedBy', 'name department')
    .sort({ publishedDate: -1 })
    .limit(6);

    res.json({
      ...society.toObject(),
      recentEvents,
      recentPublications
    });
  } catch (error) {
    console.error('Get society error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/societies
// @desc    Create new society
// @access  Private (Admin only)
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const {
      name,
      description,
      mission,
      vision,
      logo,
      bannerImage,
      socialLinks,
      contactInfo
    } = req.body;

    // Check if society already exists
    const existingSociety = await Society.findOne({ name });
    if (existingSociety) {
      return res.status(400).json({ message: 'Society already exists' });
    }

    const society = new Society({
      name,
      description,
      mission,
      vision,
      logo,
      bannerImage,
      socialLinks: socialLinks || {},
      contactInfo: contactInfo || {}
    });

    await society.save();

    res.status(201).json({
      message: 'Society created successfully',
      society
    });
  } catch (error) {
    console.error('Create society error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/societies/:name
// @desc    Update society
// @access  Private (Admin only)
router.put('/:name', auth, adminAuth, async (req, res) => {
  try {
    const societyName = decodeURIComponent(req.params.name);
    
    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({ message: 'Society not found' });
    }

    const updateFields = { ...req.body };
    delete updateFields._id;
    delete updateFields.name; // Don't allow name changes
    delete updateFields.createdAt;
    delete updateFields.updatedAt;

    const updatedSociety = await Society.findOneAndUpdate(
      { name: societyName },
      updateFields,
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Society updated successfully',
      society: updatedSociety
    });
  } catch (error) {
    console.error('Update society error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/societies/:name/members
// @desc    Add member to society
// @access  Private (Admin only)
router.post('/:name/members', auth, adminAuth, async (req, res) => {
  try {
    const societyName = decodeURIComponent(req.params.name);
    const { userId, position } = req.body;

    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({ message: 'Society not found' });
    }

    // Check if user is already a member
    const existingMember = society.members.find(
      member => member.user.toString() === userId
    );

    if (existingMember) {
      return res.status(400).json({ message: 'User is already a member of this society' });
    }

    society.members.push({
      user: userId,
      position: position || 'Member'
    });

    await society.save();
    await society.populate('members.user', 'name email profileImage department year');

    res.json({
      message: 'Member added successfully',
      members: society.members
    });
  } catch (error) {
    console.error('Add member error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/societies/:name/members/:userId
// @desc    Remove member from society
// @access  Private (Admin only)
router.delete('/:name/members/:userId', auth, adminAuth, async (req, res) => {
  try {
    const societyName = decodeURIComponent(req.params.name);
    const { userId } = req.params;

    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({ message: 'Society not found' });
    }

    society.members = society.members.filter(
      member => member.user.toString() !== userId
    );

    await society.save();

    res.json({ message: 'Member removed successfully' });
  } catch (error) {
    console.error('Remove member error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/societies/:name/officers
// @desc    Update society officers
// @access  Private (Admin only)
router.put('/:name/officers', auth, adminAuth, async (req, res) => {
  try {
    const societyName = decodeURIComponent(req.params.name);
    const { chairperson, viceChairperson, secretary, treasurer } = req.body;

    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({ message: 'Society not found' });
    }

    if (chairperson) society.chairperson = chairperson;
    if (viceChairperson) society.viceChairperson = viceChairperson;
    if (secretary) society.secretary = secretary;
    if (treasurer) society.treasurer = treasurer;

    await society.save();
    await society.populate([
      { path: 'chairperson', select: 'name email profileImage position' },
      { path: 'viceChairperson', select: 'name email profileImage position' },
      { path: 'secretary', select: 'name email profileImage position' },
      { path: 'treasurer', select: 'name email profileImage position' }
    ]);

    res.json({
      message: 'Officers updated successfully',
      officers: {
        chairperson: society.chairperson,
        viceChairperson: society.viceChairperson,
        secretary: society.secretary,
        treasurer: society.treasurer
      }
    });
  } catch (error) {
    console.error('Update officers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/societies/:name/achievements
// @desc    Add achievement to society
// @access  Private (Admin only)
router.post('/:name/achievements', auth, adminAuth, async (req, res) => {
  try {
    const societyName = decodeURIComponent(req.params.name);
    const { title, description, date, image, category } = req.body;

    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({ message: 'Society not found' });
    }

    society.achievements.push({
      title,
      description,
      date,
      image,
      category
    });

    await society.save();

    res.json({
      message: 'Achievement added successfully',
      achievements: society.achievements
    });
  } catch (error) {
    console.error('Add achievement error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/societies/:name/gallery
// @desc    Add images to society gallery
// @access  Private (Admin only)
router.post('/:name/gallery', auth, adminAuth, async (req, res) => {
  try {
    const societyName = decodeURIComponent(req.params.name);
    const { images } = req.body; // Array of { image, caption, event }

    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({ message: 'Society not found' });
    }

    const newImages = images.map(img => ({
      ...img,
      uploadedBy: req.user._id
    }));

    society.gallery.push(...newImages);
    await society.save();

    res.json({
      message: 'Images added to gallery successfully',
      gallery: society.gallery
    });
  } catch (error) {
    console.error('Add gallery images error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/societies/:name/resources
// @desc    Add resource to society
// @access  Private (Admin only)
router.post('/:name/resources', auth, adminAuth, async (req, res) => {
  try {
    const societyName = decodeURIComponent(req.params.name);
    const { title, description, url, type } = req.body;

    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({ message: 'Society not found' });
    }

    society.resources.push({
      title,
      description,
      url,
      type,
      uploadedBy: req.user._id
    });

    await society.save();

    res.json({
      message: 'Resource added successfully',
      resources: society.resources
    });
  } catch (error) {
    console.error('Add resource error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/societies/:name/stats
// @desc    Get society statistics
// @access  Public
router.get('/:name/stats', async (req, res) => {
  try {
    const societyName = decodeURIComponent(req.params.name);

    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({ message: 'Society not found' });
    }

    const eventStats = await Event.aggregate([
      { $match: { society: societyName } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const publicationStats = await Publication.aggregate([
      { $match: { society: societyName, status: 'approved' } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalMembers = society.members.length;
    const totalEvents = await Event.countDocuments({ society: societyName });
    const totalPublications = await Publication.countDocuments({ 
      society: societyName, 
      status: 'approved' 
    });

    res.json({
      totalMembers,
      totalEvents,
      totalPublications,
      eventsByStatus: eventStats,
      publicationsByCategory: publicationStats,
      achievements: society.achievements.length,
      galleryImages: society.gallery.length,
      resources: society.resources.length
    });
  } catch (error) {
    console.error('Get society stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
