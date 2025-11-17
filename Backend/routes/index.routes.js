const { Router } = require('express');
const router = Router();

const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');

// Rutas de autenticación (signup, signin) en /api/
router.use('/api', authRoutes);

// Rutas de usuarios (CRUD) en /api/users/
router.use('/api/users', userRoutes);

// Root
router.get('/', (req, res) => {
  res.json({ message: 'Bienvenido al API de usuarios' });
});

module.exports = router;