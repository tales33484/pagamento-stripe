// Função Netlify para criar PaymentIntent
exports.handler = async (event) => {
  const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY); // ✅ dentro do handler

  try {
    const body = JSON.parse(event.body);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: body.amount,          // valor em centavos
      currency: "brl",
      payment_method_types: ["card"],
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ clientSecret: paymentIntent.client_secret }),
    };
  } catch (error) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
