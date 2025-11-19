const express = require('express');
const router = express.Router();
const eventsController = require('../controllers/eventsController');
const { isLogin, isAdmin } = require('../middleware/isLogin');

// Public routes
router.get('/', eventsController.getAllEvents);
router.get('/:id', eventsController.getEventById);

// Protected routes (require login)
router.post('/', isLogin, eventsController.createEvent);
router.post('/:id/register', isLogin, eventsController.registerForEvent);

// Admin only routes
router.put('/:id', isLogin, isAdmin, eventsController.updateEvent);
router.delete('/:id', isLogin, isAdmin, eventsController.deleteEvent);

module.exports = router;