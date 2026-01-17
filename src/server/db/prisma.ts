// src/server/db/prisma.ts
import { PrismaClient } from '../../generated/prisma/client';

const prisma = new PrismaClient();

export { prisma };

// // src/lib/prisma.ts
// import { PrismaClient } from '@prisma/client';
// // import 'dotenv/config'; // Or let Astro handle it

// let prisma: PrismaClient;

// if (process.env.NODE_ENV === 'production') {
//   prisma = new PrismaClient();
// } else {
//   // For development, use a global to avoid recreating client on hot reload
//   if (!global.prisma) {
//     global.prisma = new PrismaClient();
//   }
//   prisma = global.prisma;
// }

// export default prisma;

