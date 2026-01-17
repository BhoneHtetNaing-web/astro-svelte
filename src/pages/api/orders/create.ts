// src/pages/api/orders/create.ts
import { PrismaClient } from '@prisma/client';
// import { createOrder } from '../../../lib/orders/orderService';

const prisma = new PrismaClient();

export const POST = async ({ request }) => {
    const { userId, items, total } = await request.json();
    
    const order = await prisma.order.create({
        data: {
            userId,
            total,
            status: "PENDING_PAYMENT",
            items: {
                create: items.map((i) => ({
                    productId: i.id,
                    qty: i.qty,
                    price: i.price,
                })),
            },
        },
    });

    return new Response(JSON.stringify(order));
}