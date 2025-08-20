import { prisma } from "../lib/prisma.js";

export const listStores = async (req, res) => {
  const { q = "", sortBy = "name", sortDir = "asc", page = "1", pageSize = "10" } = req.query;
  const where = q ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { address: { contains: q, mode: "insensitive" } }] } : {};
  const skip = (Number(page) - 1) * Number(pageSize);
  const take = Number(pageSize);
  const items = await prisma.store.findMany({ where, skip, take, orderBy: { [sortBy]: sortDir }, include: { ratings: true } });
  const mapped = await Promise.all(items.map(async (s) => {
    const overall = s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.value,0)/s.ratings.length) : 0;
    let userRating = null;
    if (req.user) {
      const r = await prisma.rating.findUnique({ where: { userId_storeId: { userId: req.user.id, storeId: s.id } } });
      userRating = r?.value ?? null;
    }
    return { id: s.id, name: s.name, address: s.address, overallRating: Number(overall.toFixed(2)), userRating };
  }));
  const total = await prisma.store.count({ where });
  res.json({ items: mapped, total });
};

export const storeDetail = async (req, res) => {
  const s = await prisma.store.findUnique({ where: { id: req.params.id }, include: { ratings: true } });
  if (!s) return res.status(404).json({ message: "Not found" });
  const overall = s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.value,0)/s.ratings.length) : 0;
  res.json({ id: s.id, name: s.name, address: s.address, overallRating: Number(overall.toFixed(2)) });
};
