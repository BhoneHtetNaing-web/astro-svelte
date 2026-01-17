// src/pages/api/products.ts
// API Route (Backend in Astro)
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
    return new Response(
        JSON.stringify([
            { id: 1, name: "T-shirt", price: 200000, image: "/img/shirt.jpg" },
            { id: 2, name: "Shoes", price: 600000, image: "/img/shoes.jpg" },
        ]),
        { status: 200 }
    );
};