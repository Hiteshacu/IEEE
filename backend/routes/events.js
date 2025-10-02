const express = require('express');
const Event = require('../models/Event');
const User = require('../models/User');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/events
// @desc    Get all events with pagination and filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      society,
      eventType,
      status = 'upcoming',
      search
    } = req.query;

    const query = {};
    
    if (society && society !== 'all') query.society = society;
    if (eventType && eventType !== 'all') query.eventType = eventType;
    if (status && status !== 'all') query.status = status;
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { venue: { $regex: search, $options: 'i' } }
      ];
    }

    const events = await Event.find(query)
      .populate('organizers', 'name email position profileImage')
      .populate('createdBy', 'name email')
      .sort({ date: status === 'completed' ? -1 : 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Event.countDocuments(query);

    res.json({
      events,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/events/:id
// @desc    Get single event
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizers', 'name email position profileImage department year')
      .populate('participants.user', 'name email department year profileImage')
      .populate('createdBy', 'name email')
      .populate('feedback.user', 'name profileImage');

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json(event);
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/events
// @desc    Create new event
// @access  Private (Admin only)
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      venue,
      society,
      eventType,
      organizers,
      maxParticipants,
      registrationDeadline,
      requirements,
      agenda,
      resources
    } = req.body;

    const event = new Event({
      title,
      description,
      date,
      venue,
      society,
      eventType,
      organizers: organizers || [],
      maxParticipants,
      registrationDeadline,
      requirements,
      agenda: agenda || [],
      resources: resources || [],
      createdBy: req.user._id
    });

    await event.save();
    await event.populate('organizers', 'name email position profileImage');

    res.status(201).json({
      message: 'Event created successfully',
      event
    });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/events/:id
// @desc    Update event
// @access  Private (Admin only)
router.put('/:id', auth, adminAuth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const updateFields = { ...req.body };
    delete updateFields._id;
    delete updateFields.createdBy;

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    ).populate('organizers', 'name email position profileImage');

    res.json({
      message: 'Event updated successfully',
      event: updatedEvent
    });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/events/:id
// @desc    Delete event
// @access  Private (Admin only)
router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/events/:id/register
// @desc    Register for event
// @access  Private
router.post('/:id/register', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if registration is open
    if (!event.isRegistrationOpen) {
      return res.status(400).json({ message: 'Registration is closed for this event' });
    }

    // Check registration deadline
    if (event.registrationDeadline && new Date() > event.registrationDeadline) {
      return res.status(400).json({ message: 'Registration deadline has passed' });
    }

    // Check if already registered
    const isRegistered = event.participants.some(
      p => p.user.toString() === req.user._id.toString()
    );

    if (isRegistered) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    // Check max participants
    if (event.maxParticipants && event.participants.length >= event.maxParticipants) {
      return res.status(400).json({ message: 'Event is full' });
    }

    // Add participant
    event.participants.push({
      user: req.user._id,
      registrationDate: new Date()
    });

    await event.save();

    res.json({ message: 'Successfully registered for the event' });
  } catch (error) {
    console.error('Event registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/events/:id/register
// @desc    Unregister from event
// @access  Private
router.delete('/:id/register', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Remove participant
    event.participants = event.participants.filter(
      p => p.user.toString() !== req.user._id.toString()
    );

    await event.save();

    res.json({ message: 'Successfully unregistered from the event' });
  } catch (error) {
    console.error('Event unregistration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/events/:id/photos
// @desc    Add photos to event
// @access  Private (Admin only)
router.post('/:id/photos', auth, adminAuth, async (req, res) => {
  try {
    const { photos } = req.body; // Array of { url, caption }

    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const newPhotos = photos.map(photo => ({
      ...photo,
      uploadedBy: req.user._id
    }));

    event.photos.push(...newPhotos);
    await event.save();

    res.json({
      message: 'Photos added successfully',
      photos: newPhotos
    });
  } catch (error) {
    console.error('Add photos error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/events/:id/feedback
// @desc    Add feedback for event
// @access  Private
router.post('/:id/feedback', auth, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user attended the event
    const participant = event.participants.find(
      p => p.user.toString() === req.user._id.toString()
    );

    if (!participant || !participant.attended) {
      return res.status(400).json({ message: 'You must attend the event to provide feedback' });
    }

    // Check if feedback already exists
    const existingFeedback = event.feedback.find(
      f => f.user.toString() === req.user._id.toString()
    );

    if (existingFeedback) {
      existingFeedback.rating = rating;
      existingFeedback.comment = comment;
      existingFeedback.date = new Date();
    } else {
      event.feedback.push({
        user: req.user._id,
        rating,
        comment
      });
    }

    await event.save();

    res.json({ message: 'Feedback submitted successfully' });
  } catch (error) {
    console.error('Add feedback error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
