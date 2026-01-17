import { prisma } from '../../server/db/prisma';
import { logAdminAction } from './adminLog';
import { sendTelegram } from '../notify/telegram';

export async function verifyPayment({
    orderId,
    adminId,
}: {
    orderId: number;
    adminId: number;
}) {
    const order = await prisma.order.update({
        where: { id: orderId },
        data: { status: "PAID" },
    });

    //🧾 Admin Audit Log
    await logAdminAction({
        adminId,
        action: "VERIFY_PAYMENT",
        orderId,
    });

    // ⏰Telegram = Payment Verified
    await sendTelegram(`✅ Order #${order.id} verified by admin`);

    return order;
}