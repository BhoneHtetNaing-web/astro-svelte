import { cancelExpiredOrders } from '../../../lib/orders/orderExpire';

export const GET = async () => {
    await cancelExpiredOrders();
    return new Response("Expired orders cancelled");
};