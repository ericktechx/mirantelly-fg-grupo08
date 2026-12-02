const express = require('express');
const path = require('path');
const exigirAutenticacao = require('../middlewares/auth_middleware');
const adminController = require('../controllers/admin_controller');

const router = express.Router();

const frontend = path.join(__dirname, '../../frontend');

// Página administrativa protegida.
router.get('/admin.html', exigirAutenticacao, (req, res) => {
    res.sendFile(path.join(frontend, 'pages', 'private', 'admin.html'));
});

// Página de mensagens protegida.
router.get('/admin/mensagens', exigirAutenticacao, (req, res) => {
    res.sendFile(path.join(frontend, 'pages', 'private', 'mensagens.html'));
});

// Cadastrar curso.
router.post('/admin/cursos', exigirAutenticacao, adminController.cadastrarCurso);

module.exports = router;
