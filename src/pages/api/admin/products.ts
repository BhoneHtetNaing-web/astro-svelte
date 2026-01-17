// src/pages/api/admin/products.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const GET = async () => {
    const products = await prisma.product.findMany();
    return new Response(JSON.stringify(products));
};

export const POST = async ({ request }) => {
    const data = await request.json();
    const product = await prisma.product.create({ data });
    return new Response(JSON.stringify(product));
}