const express = require('express');
const router = express.Router();
const { registerUser, loginUser, logoutUser, refreshAccessToken } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.post('/refresh', refreshAccessToken);
const { protect } = require('../middleware/authMiddleware');

router.get('/profile', protect, (req, res) => {
  res.json({ message: 'This is protected data', user: req.user });
});

module.exports = router;