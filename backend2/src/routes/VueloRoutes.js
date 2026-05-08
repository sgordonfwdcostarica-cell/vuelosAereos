const express = require('express');
const router = express.Router();
const VueloController = require('../controllers/VueloController');

router.get('/', VueloController.getAll);
router.get('/:id', VueloController.getById);
router.post('/crear', VueloController.create);
router.put('/editar/:id', VueloController.update);
router.delete('/eliminar/:id', VueloController.delete);

module.exports = router;
