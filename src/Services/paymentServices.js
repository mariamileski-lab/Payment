const paymentRepository =
require('../Repositories/paymentRepository');

const TAX_RATES = {
    USD: 0.05,
    BRL: 0.10
};

function validatePayment(
    userId,
    amount,
    currency
) {

    if (!userId) {
        throw new Error('Usuário inválido');
    }

    if (amount <= 0) {
        throw new Error('Valor inválido');
    }

    if (!TAX_RATES[currency]) {
        throw new Error('Moeda não suportada');
    }
}

function calculateTotalAmount(
    amount,
    currency
) {
    const taxRate =
        TAX_RATES[currency];

    return amount +
        (amount * taxRate);
}

async function processPayment(
    userId,
    amount,
    currency
) {

    validatePayment(
        userId,
        amount,
        currency
    );

    const totalAmount =
        calculateTotalAmount(
            amount,
            currency
        );

    await paymentRepository.savePayment({
        userId,
        amount,
        currency,
        totalAmount
    });

    return totalAmount;
}

module.exports = {
    processPayment
};