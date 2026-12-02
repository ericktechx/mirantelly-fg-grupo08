const express = require('express');
const router = express.Router();

const contatoController = require('../controllers/contato_controller');

router.post('/contato', contatoController.enviarMensagem);

module.exports = router;
