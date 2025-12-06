//routes/users.routes.js
//Author: Mason Kerr
//Student ID: 301517873
const express = require('express');
const router = express.Router();
const users = require('../controllers/user.controller');
const auth = require('../controllers/auth.controller');
const { verifyToken } = require('../middleware/auth.middleware');

//Public auth endpoints (no token required)
router.post('/auth/login', auth.login);
router.post('/auth/register', auth.register);

//Get all users - PROTECTED (requires valid JWT token)
router.get('/', verifyToken, users.findAll);

//Get 1 user by id - PROTECTED (requires valid JWT token)
router.get('/:id', verifyToken, users.findOne);

//Add a new user
router.post('/', users.create);

//Update a user by id
router.put('/:id', users.update);

//Delete a user by id - PROTECTED (requires valid JWT token)
router.delete('/:id', verifyToken, users.deleteOne);

//Delete all users - PROTECTED (requires valid JWT token)
router.delete('/', verifyToken, users.deleteAll);

module.exports = router;