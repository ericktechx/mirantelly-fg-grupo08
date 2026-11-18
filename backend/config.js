// config.js -- Recebe as configurações do .env
require('dotenv').config();

const config = {
    banco: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    }
};

module.exports = config;
