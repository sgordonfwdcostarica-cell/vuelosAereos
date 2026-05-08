const express = require('express');
const router = express.Router();
const ReservaController = require('../controllers/ReservaController');

router.get('/', ReservaController.getAll);
router.get('/usuario/:usuarioId', ReservaController.getByUsuario);
router.post('/crear', ReservaController.create);
router.put('/cancelar/:id', ReservaController.cancel);

module.exports = router;
