import { prisma } from "../lib/prisma.js";
import { adminCreateUserSchema } from "../lib/validators.js";

export const metrics = async (req, res) => {
  const [totalUsers, totalStores, totalRatings] = await Promise.all([
    prisma.user.count(), prisma.store.count(), prisma.rating.count()
  ]);
  res.json({ totalUsers, totalStores, totalRatings });
};

export const createUser = async (req, res) => {
  const parsed = adminCreateUserSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { name, email, address, password, role } = parsed.data;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return res.status(409).json({ message: "Email already exists" });
  const hash = (await import("bcryptjs")).default.hashSync(password, 10);
  const u = await prisma.user.create({ data: { name, email, address, passwordHash: hash, role } });
  res.status(201).json({ id: u.id });
};

export const listUsers = async (req, res) => {
  const { q = "", role, sortBy = "name", sortDir = "asc", page = "1", pageSize = "10" } = req.query;
  const where = {
    AND: [
      q ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }, { address: { contains: q, mode: "insensitive" } }] } : {},
      role ? { role } : {}
    ]
  };
  const skip = (Number(page) - 1) * Number(pageSize);
  const take = Number(pageSize);
  const [items, total] = await Promise.all([
    prisma.user.findMany({ where, skip, take, orderBy: { [sortBy]: sortDir }, select: { id:true, name:true, email:true, address:true, role:true } }),
    prisma.user.count({ where })
  ]);
  res.json({ items, total });
};

export const userDetail = async (req, res) => {
  const u = await prisma.user.findUnique({ where: { id: req.params.id }, select: { id:true, name:true, email:true, address:true, role:true } });
  if (!u) return res.status(404).json({ message: "Not found" });
  if (u.role === "OWNER") {
    const avg = await prisma.rating.aggregate({ _avg: { value: true }, where: { store: { ownerId: u.id } } });
    return res.json({ ...u, rating: avg._avg.value || 0 });
  }
  res.json(u);
};

export const createStore = async (req, res) => {
  const { name, email, address, ownerId } = req.body;
  if (!name || !address) return res.status(400).json({ message: "Missing required fields" });
  if (ownerId) {
    const owner = await prisma.user.findUnique({ where: { id: ownerId } });
    if (!owner || owner.role !== "OWNER") return res.status(400).json({ message: "ownerId must be an OWNER user" });
  }
  const s = await prisma.store.create({ data: { name, email, address, ownerId: ownerId || null } });
  res.status(201).json({ id: s.id });
};

export const listStoresAdmin = async (req, res) => {
  const { q = "", sortBy = "name", sortDir = "asc", page = "1", pageSize = "10" } = req.query;
  const where = q ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }, { address: { contains: q, mode: "insensitive" } }] } : {};
  const skip = (Number(page) - 1) * Number(pageSize);
  const take = Number(pageSize);
  const [items, total] = await Promise.all([
    prisma.store.findMany({ where, skip, take, orderBy: { [sortBy]: sortDir }, include: { ratings: { select: { value: true } } } }),
    prisma.store.count({ where })
  ]);
  const mapped = items.map(s => ({
    id: s.id, name: s.name, email: s.email, address: s.address,
    rating: s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.value,0) / s.ratings.length) : 0
  }));
  res.json({ items: mapped, total });
};
