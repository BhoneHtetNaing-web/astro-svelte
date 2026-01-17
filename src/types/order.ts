// src/types/order.ts

import type { OrderStatus, PaymentMethod } from '../generated/prisma/client';
/**
 * Product snapshot stored in order item
 */
export interface OrderItem {
    id: string;
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
}

/**
 * Shopping / customer info
 */
export interface OrderCustomer {
    name: string;
    phone: string;
    email?: string;
    address?: string;
}

/**
 * Main Order type (used in frontend & API)
 */
export interface Order {
    id: string;
    userId?: string | null;

    items: OrderItem[];
    customer: OrderCustomer;

    totalAmount: number;

    status: OrderStatus;
    paymentMethod: PaymentMethod;
    
    paymentIntentId?: string;
    paymentSlipUrl?: string | null;

    createdAt: string;
    updatedAt: string;
}