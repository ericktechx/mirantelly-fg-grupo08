// connect.js -- Se conecta ao banco de dados com as configs definidas
const mariadb = require('mariadb');
const config = require('./config');

const bd = mariadb.createPool({
    ...config.banco,
    connectionLimit: 5
});

module.exports = bd;
