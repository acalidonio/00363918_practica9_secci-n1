// backend/routes/auth.routes.js
const { Router } = require('express');
const router = Router();

const authController = require('../controllers/auth.controller');
const verifyToken = require('../middlewares/verifyToken');

// POST /api/signup
router.post('/signup', authController.signUp);

// POST /api/signin
router.post('/signin', authController.signIn);

// GET /api/protected
router.get('/protected', verifyToken, (req, res) => {
  res.json({ message: 'Ruta protegida', userId: req.userId });
});

module.exports = router;