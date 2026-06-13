"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const bcrypt = __importStar(require("bcryptjs"));
const pool = new pg_1.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
async function main() {
    console.log('🌱 Starting database seed...\n');
    await prisma.orderItemIngredient.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.ingredient.deleteMany();
    await prisma.category.deleteMany();
    await prisma.user.deleteMany();
    console.log('✅ Cleared existing data');
    const tables = ['categories', 'products', 'ingredients', 'users', 'orders', 'order_items', 'order_item_ingredients'];
    for (const table of tables) {
        try {
            await prisma.$executeRawUnsafe(`ALTER SEQUENCE ${table}_id_seq RESTART WITH 1`);
        }
        catch { }
    }
    console.log('✅ Reset sequences\n');
    const ADMIN_PHONE = '+998901234567';
    const ADMIN_PASSWORD = 'Admin123!';
    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await prisma.user.create({
        data: { name: 'Flavor Admin', phone: ADMIN_PHONE, password: hashed, role: 'ADMIN' },
    });
    console.log('✅ Admin user created');
    await prisma.category.createMany({
        data: [
            { id: 1, name: 'Burgers' },
            { id: 2, name: 'Pizzas' },
            { id: 3, name: 'Snacks' },
            { id: 4, name: 'Combos' },
            { id: 5, name: 'Salads' },
            { id: 6, name: 'Drinks' },
            { id: 7, name: 'Sauces' },
            { id: 8, name: 'Desserts' },
        ],
    });
    console.log('✅ Created 8 categories');
    await prisma.ingredient.createMany({
        data: [
            { id: 1, name: 'Pepperoni', price: 15 },
            { id: 2, name: 'Mushrooms', price: 10 },
            { id: 3, name: 'Bell Pepper', price: 10 },
            { id: 4, name: 'Olives', price: 10 },
            { id: 5, name: 'Onion', price: 8 },
            { id: 6, name: 'Cheddar', price: 10 },
            { id: 7, name: 'Bacon', price: 15 },
        ],
    });
    console.log('✅ Created 7 ingredients');
    await prisma.product.createMany({
        data: [
            { id: 1, name: 'Classic Flavor Burger', price: 55, categoryId: 1, imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop' },
            { id: 2, name: 'Spicy Crispy Burger', price: 60, categoryId: 1, imageUrl: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&auto=format&fit=crop' },
            { id: 3, name: 'BBQ Bacon Burger', price: 75, categoryId: 1, imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&auto=format&fit=crop' },
            { id: 4, name: 'Margherita', price: 65, categoryId: 2, imageUrl: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&auto=format&fit=crop' },
            { id: 5, name: 'Pepperoni Pizza', price: 75, categoryId: 2, imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&auto=format&fit=crop' },
            { id: 6, name: 'Mushroom & Truffle', price: 80, categoryId: 2, imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop' },
            { id: 7, name: 'Crispy Fries', price: 20, categoryId: 3, imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop' },
            { id: 8, name: 'Chicken Nuggets', price: 30, categoryId: 3, imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop' },
            { id: 9, name: 'Onion Rings', price: 22, categoryId: 3, imageUrl: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=600&auto=format&fit=crop' },
            { id: 10, name: 'Burger Combo', price: 90, categoryId: 4, imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop' },
            { id: 11, name: 'Family Box', price: 175, categoryId: 4, imageUrl: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600&auto=format&fit=crop' },
            { id: 12, name: 'Caesar Salad', price: 35, categoryId: 5, imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&auto=format&fit=crop' },
            { id: 13, name: 'Greek Salad', price: 32, categoryId: 5, imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop' },
            { id: 14, name: 'Coca-Cola', price: 12, categoryId: 6, imageUrl: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&auto=format&fit=crop' },
            { id: 15, name: 'Fresh Lemonade', price: 18, categoryId: 6, imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&auto=format&fit=crop' },
            { id: 16, name: 'Mango Smoothie', price: 22, categoryId: 6, imageUrl: 'https://images.unsplash.com/photo-1553530979-fbb9e4aee36f?w=600&auto=format&fit=crop' },
            { id: 17, name: 'BBQ Sauce', price: 5, categoryId: 7, imageUrl: 'https://images.unsplash.com/photo-1612871689959-bb0e7b04c0d6?w=600&auto=format&fit=crop' },
            { id: 18, name: 'Garlic Sauce', price: 5, categoryId: 7, imageUrl: 'https://images.unsplash.com/photo-1559181567-c3190bead345?w=600&auto=format&fit=crop' },
            { id: 19, name: 'Chocolate Brownie', price: 28, categoryId: 8, imageUrl: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&auto=format&fit=crop' },
            { id: 20, name: 'Cheesecake', price: 32, categoryId: 8, imageUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&auto=format&fit=crop' },
        ],
    });
    console.log('✅ Created 20 products');
    await prisma.$executeRaw `SELECT setval('categories_id_seq',  (SELECT MAX(id) FROM categories))`;
    await prisma.$executeRaw `SELECT setval('ingredients_id_seq', (SELECT MAX(id) FROM ingredients))`;
    await prisma.$executeRaw `SELECT setval('products_id_seq',    (SELECT MAX(id) FROM products))`;
    await prisma.$executeRaw `SELECT setval('users_id_seq',       (SELECT MAX(id) FROM users))`;
    console.log('✅ Sequences updated\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✨  SEED COMPLETED SUCCESSFULLY!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
    console.log('🔐  ADMIN CREDENTIALS:');
    console.log(`    Phone:    ${ADMIN_PHONE}`);
    console.log(`    Password: ${ADMIN_PASSWORD}`);
    console.log('');
    console.log('    Login at:   http://localhost:3000/login');
    console.log('    Dashboard:  http://localhost:3000/admin');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}
main()
    .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
});
//# sourceMappingURL=seed.js.map

