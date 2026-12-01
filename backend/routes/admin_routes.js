const express = require('express');
const path = require('path');
const exigirAutenticacao = require('../middlewares/auth_middleware');

const router = express.Router();

const frontend = path.join(__dirname, '../../frontend');

// Página administrativa protegida.
router.get('/admin.html', exigirAutenticacao, (req, res) => {
    res.sendFile(path.join(frontend, 'pages', 'private', 'admin.html'));
});

module.exports = router;
