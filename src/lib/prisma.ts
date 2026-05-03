import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
// @ts-ignore
import { PrismaClient } from "../../generated/prisma/client";

const adapter = new PrismaMariaDb({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'ClarityDesk',
    connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });
export { prisma };