const express = require('express');
const router = express.Router();
const { registerUser, loginUser, updateGoal } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/signup', registerUser);
router.post('/login', loginUser);
router.put('/goal', protect, updateGoal);

module.exports = router;
