// src/pages/api/admin/orders/verify.ts
// a few error
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const POST = async ({ request }) => {
    const { id } = await request.json();

    await prisma.order.update({
        where: { id },
        data: { status: "PAID" },
    });

    return new Response(JSON.stringify({ success: true }));
};