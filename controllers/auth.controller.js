//controllers/auth.controller.js
//Author: Mason Kerr
//Student ID: 301517873

const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const fs = require('fs');


//Login Verifies user credentials and returns JWT token
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    //Validate that both email and password are provided
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    //Find user by email
    const user = await User.findOne({ email });

    //Check if user exists and password matches
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    //Create JWT token that expires in 24 hours
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    //Return token and user info (don't return password)
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


//Register a new user
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //Validate that all required fields are provided
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    //Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    //Create new user
    const user = new User({ name, email, password });
    const saved = await user.save();

    //Create JWT token for the newly registered user
    const token = jwt.sign(
      { id: saved._id, email: saved.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    //Return token and user info
    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: saved._id,
        name: saved.name,
        email: saved.email
      }
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
