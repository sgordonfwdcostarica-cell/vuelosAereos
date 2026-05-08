
const express = require('express');
const router = express.Router();

const PagoController = require('../controllers/PagoController');

// GET
router.get('/', PagoController.getAll);
router.get('/:id', PagoController.getById);

// POST
router.post('/crear', PagoController.create);

// PUT
router.put('/:id', PagoController.update);

// DELETE
router.delete('/:id', PagoController.delete);

module.exports = router;

