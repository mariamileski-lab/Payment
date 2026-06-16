const express = require('express');

const app = express();

const paymentRoutes =
require('./Routes/paymentRoutes');

app.use(express.json());

app.use(paymentRoutes);

app.listen(3000, () => {
    console.log(
        'Servidor rodando na porta 3000'
    );
});
