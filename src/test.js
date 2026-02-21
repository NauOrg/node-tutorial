import prisma from "./prisma.js";

const user = await prisma.user.findMany();

console.log(user);

await prisma.$disconnect();