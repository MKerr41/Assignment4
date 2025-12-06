//routes/contacts.routes.js
//Author: Mason Kerr
//Student ID: 301517873
const express = require('express');
const router = express.Router();
const contacts = require('../controllers/contact.controller');
const { verifyToken } = require('../middleware/auth.middleware');

//Get all contacts - PROTECTED (requires valid JWT token)
router.get('/', verifyToken, contacts.findAll);

//Get 1 contact by id - PROTECTED (requires valid JWT token)
router.get('/:id', verifyToken, contacts.findOne);

//Add a new contact
router.post('/', contacts.create);

//Update a contact by id
router.put('/:id', contacts.update);

//Remove a contact by id - PROTECTED (requires valid JWT token)
router.delete('/:id', verifyToken, contacts.deleteOne);

//Remove all contacts - PROTECTED (requires valid JWT token)
router.delete('/', verifyToken, contacts.deleteAll);

module.exports = router;