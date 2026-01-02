const express = require('express');
const router  = express.Router();
const upload = require('../middleware/multerConfig');
const { createEvent, getEvents, updateEvent, deleteEvent } = require('../controllers/eventController');

//Post Route Create 
router.post('/events',upload.single('images'),createEvent);
router.get('/events', getEvents)
router.put('/events/:id',upload.single('images'), updateEvent)
router.delete('/events/:id', deleteEvent)

module.exports = router;