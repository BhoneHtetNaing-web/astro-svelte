// src/middleware/admin.ts
import type { User } from '../generated/prisma/client';

export function isAdmin(user: User | null): boolean {
    return user?.role === "ADMIN"; // return !!user && user.role === "ADMIN";
}