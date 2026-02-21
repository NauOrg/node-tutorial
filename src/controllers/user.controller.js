import prisma from "../prisma.js";

export const createUser = async (req, res) => {
  try {
    const user = await prisma.user.create({
      data: req.body,
    });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUsers = async (req, res) => {
  const users = await prisma.user.findMany({
    include: { posts: true },
  });
  res.json(users);
};

export const getUserById = async (req, res) => {
  const id = Number(req.params.id);

  const user = await prisma.user.findUnique({
    where: { id },
    include: { posts: true },
  });

  if (!user) return res.status(404).json({ error: "User not found" });

  res.json(user);
};

export const updateUser = async (req, res) => {
  const id = Number(req.params.id);

  const user = await prisma.user.update({
    where: { id },
    data: req.body,
  });

  res.json(user);
};

export const deleteUser = async (req, res) => {
  const id = Number(req.params.id);

  await prisma.user.delete({ where: { id } });

  res.json({ message: "User deleted" });
};
