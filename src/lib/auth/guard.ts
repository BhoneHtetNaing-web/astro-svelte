// src/auth/guard.ts
import type { User } from '../../types/user';

export function requireAdmin(user: User | null) {
    if (!user || user.role !== "admin") {
        throw new Error("Unauthorized");
    }
}