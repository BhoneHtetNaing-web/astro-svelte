// src/pages/api/users.ts
import type { APIContext } from 'astro';
import { prisma } from '../../server/db/prisma'; // Adjust path

export async function GET({ request }: APIContext) {
  try {
    const users = await prisma.user.findMany();
    return new Response(JSON.stringify(users), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Failed to fetch users' }), { status: 500 });
  }
}
