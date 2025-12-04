import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import productsData from '../data/products.json';

const connectionString = `${process.env.DATABASE_URL}`;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Start seeding...');

  // 1. KATEGORIE
  const categories = [...new Set(productsData.map((p) => p.type))];
  for (const categoryName of categories) {
    await prisma.category.upsert({
      where: { name: categoryName },
      update: {},
      create: { name: categoryName },
    });
  }

  // 2. PRODUKTY
  for (const p of productsData) {
    const category = await prisma.category.findUnique({ where: { name: p.type } });
    if (category) {
      await prisma.product.upsert({
        where: { code: p.code },
        update: { 
            amount: p.amount, 
            price: p.price 
        },
        create: {
          name: p.name,
          code: p.code,
          description: p.description,
          price: p.price,
          amount: p.amount,
          image: p.image,
          categoryId: category.id,
          createdAt: new Date(p.date), 
        },
      });
    }
  }

  // 3. UŻYTKOWNIK (Bez hasła - Auth.js)
  const user = await prisma.user.upsert({
    where: { email: 'jan@example.com' },
    update: {},
    create: {
      email: 'jan@example.com',
      name: 'Jan Kowalski',
      role: 'USER',
      // password: '...' - USUNIĘTE
    },
  });

  // 4. KOSZYK
  const existingCart = await prisma.cart.findUnique({ where: { userId: user.id } });
  if (!existingCart) {
      await prisma.cart.create({
        data: {
            userId: user.id,
            items: {
                create: [
                    { productId: 1, amount: 1 },
                    { productId: 3, amount: 2 },
                ]
            }
        }
      });
  }

  // 5. ZAMÓWIENIA
  const ordersCount = await prisma.order.count({ where: { userId: user.id } });
  if (ordersCount < 4) {
      const prod1 = await prisma.product.findFirst({ where: { id: 1 } });
      const prod2 = await prisma.product.findFirst({ where: { id: 2 } });

      if (prod1 && prod2) {
          await prisma.order.create({
              data: {
                  userId: user.id,
                  status: 'DELIVERED',
                  totalAmount: Number(prod1.price) + Number(prod2.price),
                  items: {
                      create: [
                        { 
                          productId: prod1.id, amount: 1, price: prod1.price, 
                          productName: prod1.name, productCode: prod1.code 
                        },
                        { 
                          productId: prod2.id, amount: 1, price: prod2.price, 
                          productName: prod2.name, productCode: prod2.code 
                        }
                      ]
                  }
              }
          });
          console.log('Created sample order.');
      }
  }
  
  console.log('Seeding finished successfully.');
}

main()
  .then(async () => { await prisma.$disconnect(); })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });