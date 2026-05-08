const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/UsuarioController');

router.get('/', UsuarioController.getAll);
router.post('/login', UsuarioController.login);
router.post('/crear', UsuarioController.create);

module.exports = router;
