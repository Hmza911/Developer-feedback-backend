const express = require('express');
const router = express.Router();
const {
  createFeedback,
  getAllFeedback,
  reactFeedback
 } = require('../controllers/feedbackController');


// Add new feedback
router.post('/', createFeedback);

// Get all feedback
router.get('/', getAllFeedback);

// Like/Dislike a feedback
router.put('/react', reactFeedback);

module.exports = router;
