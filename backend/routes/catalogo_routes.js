const express = require('express');
const router = express.Router();

const catalogoController = require('../controllers/catalogo_controller');

router.get('/', catalogoController.listarCursos);

module.exports = router;
