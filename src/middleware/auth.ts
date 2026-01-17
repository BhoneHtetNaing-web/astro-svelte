// src/middleware/auth.ts


export function requireAuth(user) {
    if (!user) throw new Response("Unauthorized", { status: 401 });
}

export function requireAuth(user) {
    if (user?.role !== "ADMIN") {
        throw new Response("Forbidden", { status: 403 });
    }
}