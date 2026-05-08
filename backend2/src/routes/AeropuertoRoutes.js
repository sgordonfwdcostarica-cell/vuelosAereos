const express = require('express');
const router = express.Router();
const AeropuertoController = require('../controllers/AeropuertoController');

router.get('/', AeropuertoController.getAll);
router.post('/crear', AeropuertoController.create);

module.exports = router;
