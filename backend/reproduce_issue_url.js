process.env.DATABASE_URL = 'postgresql://postgres:postgres@localhost:5432/mydb';
const { PrismaClient } = require('@prisma/client');

async function main() {
    try {
        console.log('Instantiating PrismaClient with dummy URL...');
        const prisma = new PrismaClient({});
        console.log('PrismaClient instantiated successfully.');
        await prisma.$disconnect();
    } catch (e) {
        console.error('Error instantiating PrismaClient:', e);
    }
}

main();
