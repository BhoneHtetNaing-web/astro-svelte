import { verifyPayment } from '../../../lib/admin/adminService';

export const POST = async ({ request, locals }) => {
    const body = await request.json();
    const admin = locals.user; // from auth middleware

    await verifyPayment({
        orderId: body.orderId,
        adminId: admin.id,
    });

    return new Response(JSON.stringify({ success: true }));
};