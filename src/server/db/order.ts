import { prisma } from './prisma';

export async function createOrder(data: {
    userId: number;
    total: number;
})  {
    return prisma.order.create({
        data
    });
}