import { prisma } from "../lib/prisma.js";
import { ratingSchema } from "../lib/validators.js";

export const upsertRating = async (req, res) => {
  const parsed = ratingSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { storeId, value } = parsed.data;
  const store = await prisma.store.findUnique({ where: { id: storeId } });
  if (!store) return res.status(404).json({ message: "Store not found" });

  const r = await prisma.rating.upsert({
    where: { userId_storeId: { userId: req.user.id, storeId } },
    update: { value },
    create: { value, userId: req.user.id, storeId }
  });
  res.status(201).json({ value: r.value });
};

export const ownerRatings = async (req, res) => {
  // find store by owner
  const store = await prisma.store.findFirst({ where: { ownerId: req.user.id } });
  if (!store) return res.json({ items: [], average: 0 });
  const ratings = await prisma.rating.findMany({ where: { storeId: store.id }, include: { user: { select: { id:true, name:true, email:true } } } });
  const average = ratings.length ? ratings.reduce((a,b)=>a+b.value,0)/ratings.length : 0;
  res.json({
    store: { id: store.id, name: store.name },
    items: ratings.map(r => ({ userId: r.userId, name: r.user.name, email: r.user.email, value: r.value })),
    average: Number(average.toFixed(2))
  });
};
