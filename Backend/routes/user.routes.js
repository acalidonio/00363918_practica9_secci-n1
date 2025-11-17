// backend/routes/user.routes.js
const { Router } = require('express');
const router = Router();

const userController = require('../controllers/user.controller');
const verifyToken = require('../middlewares/verifyToken');

router.use(verifyToken);

// GET /api/users/
router.get('/', userController.getUsers);

// POST /api/users/
router.post('/', userController.createUser);

// GET /api/users/:id
router.get('/:id', userController.getUserById);

// PUT /api/users/:id
router.put('/:id', userController.updateUser);

// DELETE /api/users/:id
router.delete('/:id', userController.deleteUser);

module.exports = router;