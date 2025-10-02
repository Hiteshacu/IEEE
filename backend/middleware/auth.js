const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verify JWT token
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ message: 'Token is not valid' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Check if user is admin
const adminAuth = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Check if user is admin or the owner of the resource
const adminOrOwner = (resourceUserField = 'createdBy') => {
  return async (req, res, next) => {
    try {
      if (req.user.role === 'admin') {
        return next();
      }
      
      // This middleware assumes the resource is already loaded in req.resource
      // or the user ID is available in req.params or req.body
      const resourceUserId = req.resource?.[resourceUserField] || 
                           req.params.userId || 
                           req.body.userId;
      
      if (req.user._id.toString() === resourceUserId?.toString()) {
        return next();
      }
      
      return res.status(403).json({ message: 'Access denied. Insufficient privileges.' });
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  };
};

module.exports = { auth, adminAuth, adminOrOwner };
