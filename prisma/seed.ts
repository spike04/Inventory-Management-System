import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const demoUserId = 'fd951f66-6253-4566-b1ce-63eea37a50e2'

  // Create sample products
  await prisma.product.createMany({
    data: Array.from({ length: 25 }, (_, i) => ({
      userId: demoUserId,
      name: `Product ${i + 1}`,
      price: (Math.random() * 90 + 10).toFixed(2),
      quantity: Math.floor(Math.random() * 20),
      lowStockAt: 5,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 5)),
    })),
  })

  console.log('Seeding data created successfully!')
  console.log(`Created 25 products for user ID: ${demoUserId}`)
}

main()
  .catch((e) => {
    console.log(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
