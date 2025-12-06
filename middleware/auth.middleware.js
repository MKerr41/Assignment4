//middleware/auth.middleware.js
//Author: Mason Kerr
//Student ID: 301517873

const jwt = require('jsonwebtoken');

//Middleware to verify JWT token

exports.verifyToken = (req, res, next) => {
  try {

    //Get the Authorization header
    const authHeader = req.headers.authorization;

    //Check if Authorization header exists
    if (!authHeader) {
      return res.status(401).json({ message: 'No token provided. Authorization header missing.' });
    }

    //Extract token
    const token = authHeader.split(' ')[1];

    //Check if token actually exists after splitting
    if (!token) {
      return res.status(401).json({ message: 'Invalid token format. Use: Bearer <token>' });
    }

    //Verify the token using the JWT_SECRET
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //If valid, attach the decoded user data to the request object
    req.user = decoded;

    //Move to the next middleware or route handler
    next();

  } catch (err) {

    if (err.name === 'TokenExpiredError') {
      return res.status(403).json({ message: 'Token has expired. Please login again.' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(403).json({ message: 'Invalid token. Authentication failed.' });
    }
    return res.status(403).json({ message: 'Token verification failed.' });
  }
};
