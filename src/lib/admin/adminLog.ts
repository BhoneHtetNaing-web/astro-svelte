import { prisma } from '../../server/db/prisma';

export async function logAdminAction({
    adminId,
    action,
    orderId,
}: {
    adminId: number;
    action: string;
    orderId?: number;
}) {
    await prisma.adminLog.create({
        data: {
            adminId,
            action,
            orderId,
        },
    });
}