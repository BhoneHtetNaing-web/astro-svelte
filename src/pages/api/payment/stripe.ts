// src/pages/api/payment/stripe.ts
import Stripe from "stripe";
import type { APIContext } from "astro";

const stripe = new Stripe(import.meta.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

export const POST = async ({ request }: APIContext) => {
  const { amount } = await request.json();

  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount * 100,
    currency: "usd",
  });

  return new Response(
    JSON.stringify({
      clientSecret: paymentIntent.client_secret,
    }),
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
};
