require('dotenv').config();

const app = require('./app');
const PORTA = process.env.PORT || 3000;

app.listen(PORTA, () => {
    console.log(`Mirantelly iniciado em http://localhost:${PORTA}`);
});
