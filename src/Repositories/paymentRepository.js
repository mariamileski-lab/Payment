const db = require('../Config/database');

async function savePayment(payment) {

    const query = `
        INSERT INTO payments
        (
            user_id,
            amount,
            currency,
            total_amount
        )
        VALUES (?, ?, ?, ?)
    `;

    await db.execute(query, [
        payment.userId,
        payment.amount,
        payment.currency,
        payment.totalAmount
    ]);
}

module.exports = {
    savePayment
};