import { prisma } from '../../server/db/prisma';

export async function cancelExpiredOrders() {
    const now = new Date();

    await prisma.order.updateMany({
        where: {
            status: "PENDING_PAYMENT",
            expiredAt: { It: now },
        },
        data: {
            status: "CANCELLED",
        },
    });
}