const express = require('express');
const User = require('../models/User');
const Event = require('../models/Event');
const Publication = require('../models/Publication');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users
// @desc    Get all users with pagination and filters
// @access  Private (Admin only)
router.get('/', auth, adminAuth, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      role,
      department,
      year,
      society,
      search,
      sortBy = 'name',
      sortOrder = 'asc'
    } = req.query;

    const query = { isActive: true };
    
    if (role && role !== 'all') query.role = role;
    if (department && department !== 'all') query.department = department;
    if (year && year !== 'all') query.year = parseInt(year);
    if (society && society !== 'all') query.societies = society;
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const users = await User.find(query)
      .select('-password')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await User.countDocuments(query);

    res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/:id
// @desc    Get single user
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if requesting user is admin or the user themselves
    if (req.user.role !== 'admin' && req.user._id.toString() !== req.params.id) {
      // Return limited public information
      return res.json({
        id: user._id,
        name: user.name,
        department: user.department,
        year: user.year,
        profileImage: user.profileImage,
        position: user.position,
        bio: user.bio,
        societies: user.societies
      });
    }

    // Get user's events and publications
    const userEvents = await Event.find({
      $or: [
        { 'participants.user': user._id },
        { organizers: user._id },
        { createdBy: user._id }
      ]
    }).select('title date venue status eventType society');

    const userPublications = await Publication.find({
      uploadedBy: user._id,
      status: 'approved'
    }).select('title journal publishedDate category society');

    res.json({
      user,
      events: userEvents,
      publications: userPublications
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private (Admin or self)
router.put('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check permissions
    if (req.user.role !== 'admin' && req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updateFields = { ...req.body };
    
    // Remove sensitive fields that shouldn't be updated via this route
    delete updateFields._id;
    delete updateFields.password;
    delete updateFields.email;
    delete updateFields.studentId;
    delete updateFields.createdAt;
    delete updateFields.updatedAt;
    
    // Only admins can update role and certain fields
    if (req.user.role !== 'admin') {
      delete updateFields.role;
      delete updateFields.isActive;
      delete updateFields.position;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      message: 'User updated successfully',
      user: updatedUser
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/users/:id
// @desc    Delete user (soft delete)
// @access  Private (Admin only)
router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Soft delete - set isActive to false
    user.isActive = false;
    await user.save();

    res.json({ message: 'User deactivated successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/:id/role
// @desc    Update user role
// @access  Private (Admin only)
router.put('/:id/role', auth, adminAuth, async (req, res) => {
  try {
    const { role } = req.body;
    
    if (!['admin', 'member'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.role = role;
    await user.save();

    res.json({
      message: `User role updated to ${role}`,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/:id/achievements
// @desc    Add achievement to user
// @access  Private (Admin only)
router.put('/:id/achievements', auth, adminAuth, async (req, res) => {
  try {
    const { title, description, date, certificate } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.achievements.push({
      title,
      description,
      date: date || new Date(),
      certificate
    });

    await user.save();

    res.json({
      message: 'Achievement added successfully',
      achievements: user.achievements
    });
  } catch (error) {
    console.error('Add achievement error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/stats/overview
// @desc    Get user statistics overview
// @access  Private (Admin only)
router.get('/admin/stats', auth, adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ isActive: true });
    const totalAdmins = await User.countDocuments({ role: 'admin', isActive: true });
    const totalMembers = await User.countDocuments({ role: 'member', isActive: true });

    const departmentStats = await User.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);

    const yearStats = await User.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$year',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const societyStats = await User.aggregate([
      { $match: { isActive: true } },
      { $unwind: '$societies' },
      {
        $group: {
          _id: '$societies',
          count: { $sum: 1 }
        }
      }
    ]);

    const recentUsers = await User.find({ isActive: true })
      .select('name email department year createdAt')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      total: totalUsers,
      admins: totalAdmins,
      members: totalMembers,
      byDepartment: departmentStats,
      byYear: yearStats,
      bySociety: societyStats,
      recentUsers
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/team
// @desc    Get team members (office bearers)
// @access  Public
router.get('/public/team', async (req, res) => {
  try {
    const teamMembers = await User.find({
      role: 'admin',
      isActive: true,
      position: { $ne: '' }
    })
    .select('name email department year profileImage position bio societies')
    .sort({ position: 1, name: 1 });

    res.json(teamMembers);
  } catch (error) {
    console.error('Get team members error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/leaderboard
// @desc    Get user leaderboard based on achievements and participation
// @access  Public
router.get('/public/leaderboard', async (req, res) => {
  try {
    const users = await User.aggregate([
      { $match: { isActive: true } },
      {
        $lookup: {
          from: 'events',
          localField: '_id',
          foreignField: 'participants.user',
          as: 'participatedEvents'
        }
      },
      {
        $lookup: {
          from: 'publications',
          localField: '_id',
          foreignField: 'uploadedBy',
          as: 'publications'
        }
      },
      {
        $addFields: {
          score: {
            $add: [
              { $size: '$achievements' },
              { $multiply: [{ $size: '$participatedEvents' }, 2] },
              { $multiply: [{ $size: '$publications' }, 5] }
            ]
          }
        }
      },
      {
        $project: {
          name: 1,
          department: 1,
          year: 1,
          profileImage: 1,
          achievements: 1,
          score: 1,
          eventsCount: { $size: '$participatedEvents' },
          publicationsCount: { $size: '$publications' }
        }
      },
      { $sort: { score: -1 } },
      { $limit: 20 }
    ]);

    res.json(users);
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
