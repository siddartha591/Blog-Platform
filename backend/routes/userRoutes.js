const express = require('express');
const {
  getAllUsers,
  getUserPosts,
  updateProfile,
  deleteUser
} = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(['admin']), getAllUsers);
router.get('/posts', authMiddleware, getUserPosts);
router.put('/profile', authMiddleware, updateProfile);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteUser);

module.exports = router;
