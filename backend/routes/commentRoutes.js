const express = require('express');
const {
  addComment,
  getComments,
  deleteComment
} = require('../controllers/commentController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/:postId', getComments);
router.post('/:postId', authMiddleware, addComment);
router.delete('/:id', authMiddleware, deleteComment);

module.exports = router;
