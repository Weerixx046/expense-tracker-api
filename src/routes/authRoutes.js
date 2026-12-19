const express = require('express');
const  router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddle');

router.post('/register',authController.register);
router.post('/login',authController.login);
router.get('/me',authMiddleware.authenticateToken,authController.getMe);

module.exports = router;