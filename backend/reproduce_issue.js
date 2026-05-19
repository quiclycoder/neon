const { PrismaClient } = require('@prisma/client');

async function main() {
    try {
        console.log('Instantiating PrismaClient with {} ...');
        const prisma = new PrismaClient({});
        console.log('PrismaClient instantiated successfully.');
        await prisma.$disconnect();
    } catch (e) {
        console.error('Error instantiating PrismaClient:', e);
        // Print specifically checking for engine type error
        if (e.constructor.name === 'PrismaClientConstructorValidationError') {
            console.error('Got PrismaClientConstructorValidationError');
        }
    }
}

main();
