import { uploadPayment } from '../../../lib/orders/orderService';

export const POST = async ({ request }) => {
    const form = await request.formData();
    const result = await uploadPayment(form);

    return new Response(JSON.stringify(result));
};