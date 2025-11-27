const express = require('express');
const auth = require('../middleware/auth');
const { signup, signin, getMe } = require('../controllers/authController');

const router = express.Router();

router.post('/signup', signup);
router.post('/signin', signin);
router.get('/me', auth, getMe);

module.exports = router;

