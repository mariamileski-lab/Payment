const express = require('express');

const router = express.Router();

const paymentController =
require('../Controller/paymentController');

router.post(
    '/process-payment',
    paymentController.processPayment
);

module.exports = router;
