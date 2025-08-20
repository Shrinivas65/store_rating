import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Clear existing
  await prisma.rating.deleteMany();
  await prisma.store.deleteMany();
  await prisma.user.deleteMany();

  const hash = (p) => bcrypt.hashSync(p, 10);

  const admin = await prisma.user.create({
    data: {
      name: "System Administrator (Default)",
      email: "admin@example.com",
      address: "Admin HQ, Example City, Country",
      passwordHash: hash("Admin@123!"),
      role: "ADMIN"
    }
  });

  const owner = await prisma.user.create({
    data: {
      name: "Default Store Owner Account",
      email: "owner@example.com",
      address: "Owner Street 1, Example City",
      passwordHash: hash("Owner@123!"),
      role: "OWNER"
    }
  });

  const user = await prisma.user.create({
    data: {
      name: "Normal User Account Default",
      email: "user@example.com",
      address: "User Avenue, Sample Town",
      passwordHash: hash("User@123!"),
      role: "USER"
    }
  });

  const store1 = await prisma.store.create({
    data: { name: "Green Grocery", email: "contact@greengrocery.com", address: "12 Market Rd", ownerId: owner.id }
  });
  const store2 = await prisma.store.create({
    data: { name: "Tech Nexus", email: "hello@technexus.dev", address: "88 Silicon Blvd", ownerId: owner.id }
  });
  const store3 = await prisma.store.create({
    data: { name: "Coffee Corner", email: "hi@coffeecorner.cafe", address: "27 Roast Lane" }
  });

  await prisma.rating.createMany({
    data: [
      { value: 5, userId: user.id, storeId: store1.id },
      { value: 3, userId: user.id, storeId: store2.id }
    ]
  });

  console.log("Seeded users, stores, ratings.");
}

main().finally(async () => prisma.$disconnect());
