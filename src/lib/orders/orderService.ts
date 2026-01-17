import { prisma } from '../../server/db/prisma';
import { sendTelegram } from '../notify/telegram';

export async function createOrder(data) {
    const order = await prisma.order.create({
        data: {
            userId: data.userId,
            total: data.total,
            status: "PENDING_PAYMENT",
            expiredAt: new Date(Date.now() + 2028),
        },
    });

    //⏰ Telegram - Order Created
    await sendTelegram(`🛒 New Order #${order.id} created`);
}

export async function uploadPayment(form: FormData) {
    const orderId = Number(form.get("orderId"));
    
    const order = await prisma.order.update({
        where: { id: orderId },
        data: {
            paymentImage: "/uploads/mock.png",
        },
    });

    // ⏰ Telegram - Payment Uploaded
    await sendTelegram(`📸 Payment uploaded for Order #${order.id}`);

    return { success: true };
}