const express = require('express');
const router = express.Router();

const contatoController = require('../controllers/contato_controller');
const exigirAutenticacao = require('../middlewares/auth_middleware');

// Envio público de mensagens.
router.post('/contato', contatoController.enviarMensagem);

// Operações administrativas.
router.get('/api/admin/mensagens', exigirAutenticacao, contatoController.listarMensagens);
router.patch('/api/admin/mensagens/:id/lida', exigirAutenticacao, contatoController.marcarComoLida);

module.exports = router;
