const express = require('express');
const path = require('path');

const router = express.Router();

const frontend = path.join(__dirname, '../../frontend');

// Página inicial
router.get('/', (req, res) => {
    res.sendFile(path.join(frontend, 'pages/public/inicio.html'));
});

// Página de Login
router.get('/login', (req, res) => {
    res.sendFile(path.join(frontend, 'pages/private/login.html'));
});

module.exports = router;
