// src/pages/api/payment/upload.ts
import { PrismaClient } from '@prisma/client';
import fs from 'fs';

const prisma = new PrismaClient();

export const POST = async ({ request }) => {
    const formData = await request.formData();

    const file = formData.get("image");
    const orderId = Number(formData.get("orderId"));

    if (!file || !(file instanceof File)) {
        return new Response(
            JSON.stringify({ error: 'No file upload' }),
            { status: 400 }
        );
    }

    // mock path/upload (real = S3 / Cloudinary)
    const path = `/uploads/${Date.now()}-${file.name}`;

    await prisma.order.update({
        where: { id: orderId },
        data: {
            paymentImage: path,
            status: 'PENDING_VERIFY',
        },
    });

    return new Response(
        JSON.stringify({ success: true, path }),
        { status: 200 }
    );
};