// src/pages/api/checkout.ts
import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
    const body = await request.json();

    return new Response(
        JSON.stringify({
            success: true,
            orderId: "ORDER_" + Date.now(),
        }),
        { status: 200 }
    );
};