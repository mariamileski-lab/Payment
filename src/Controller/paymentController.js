const paymentService =
require('../Services/paymentServices');

async function processPayment(
    req,
    res
) {

    try {

        const {
            userId,
            amount,
            currency
        } = req.body;

        const totalAmount =
            await paymentService.processPayment(
                userId,
                amount,
                currency
            );

        return res.status(200).json({
            message: 'Pagamento aprovado',
            totalAmount
        });

    } catch (error) {

        return res.status(400).json({
            message: error.message
        });
    }
}

module.exports = {
    processPayment
};