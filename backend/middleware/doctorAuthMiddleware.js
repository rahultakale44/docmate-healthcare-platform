const jwt = require('jsonwebtoken');

const doctorAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if token has doctorId
    if (!decoded.doctorId) {
      return res.status(403).json({ success: false, message: 'Invalid token. Doctor access required.' });
    }

    req.doctorId = decoded.doctorId;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

module.exports = doctorAuth;
