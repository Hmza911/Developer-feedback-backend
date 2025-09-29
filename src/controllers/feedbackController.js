const fs = require('fs');
const path = require('path');
const { data } = require('../constants/data');
const feedbackFile = path.join(__dirname, '../data/feedback.json');

//  read JSON
const readFeedback = () => {
  const data = fs.readFileSync(feedbackFile, 'utf-8');
  return JSON.parse(data);
};

// write JSON
const writeFeedback = (feedbacks) => {
  fs.writeFileSync(feedbackFile, JSON.stringify(feedbacks, null, 2));
};

// Create new feedback
const createFeedback = (req, res) => {
  try {
    const { title, message, tags } = req.body;

    if (!title || title.length < 5) return res.status(400).json({ message: 'Enter a descreptive title for your feedback' });
    if (!message || message.length < 10) return res.status(400).json({ message: 'Describe your feedback in detail. What would you like to see imporved and wnat issues are you experiencing? ' });
    if (tags && tags.length > 5) return res.status(400).json({ message: 'Add a tag eg(bug, feature,Ui) ' });

    data.push(
      { 
        id: Date.now(), 
        title, 
        message, 
        tags, 
        likes: 0, 
        dislikes: 0, 
        createdAt: new Date() 
      }
    );

    data.sort((a, b) => b.createdAt - a.createdAt);

    res
    .status(201)
    .json({
      status: 201,
      status_code: "HTTP_200_OK",
      message: "Feedbacks fetched successfully",
      data: data,
    })
  } catch (error) {
    res
    .status(500)
    .json({
      status: 500,
      status_code: "INTERNAL_SERVER_ERROR",
      message: "Internal server error",
      error: error,
    })
  }
};

// Get all feedback
const getAllFeedback = (req, res) => {
  
  data.sort((a, b) => b.createdAt - a.createdAt);

  res
  .status(200)
  .json({
    status: 200,
    status_code: "HTTP_200_OK",
    message: "Feedbacks fetched successfully",
    data: data,
  })
};

// React to feedback (like/dislike)
const reactFeedback = (req, res) => {
  const { feedback_id } = req.query;

  const { action, previousAction } = req.body; // action: 'like' or 'dislike'

  if (!['like', 'dislike'].includes(action)) return res.status(400).json({ message: 'Invalid action' });

  const feedbacks = readFeedback();
  const feedback = feedbacks.find(f => f.id === feedback_id);
  if (!feedback) return res.status(404).json({ message: 'Feedback not found' });

  // Remove previous reaction if exists
  if (previousAction === 'like') feedback.likes = Math.max(feedback.likes - 1, 0);
  if (previousAction === 'dislike') feedback.dislikes = Math.max(feedback.dislikes - 1, 0);

  // Add new reaction
  if (action === 'like') feedback.likes += 1;
  if (action === 'dislike') feedback.dislikes += 1;

  writeFeedback(feedbacks);
  res.json(feedback);
};

module.exports = { createFeedback, getAllFeedback, reactFeedback };
