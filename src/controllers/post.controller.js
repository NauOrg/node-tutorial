import prisma from "../prisma.js";

export const createPost = async (req, res) => {
  const { title, userId } = req.body;

  const post = await prisma.post.create({
    data: {
      title,
      userId,
    },
  });

  res.status(201).json(post);
};

export const getPosts = async (req, res) => {
  const posts = await prisma.post.findMany({
    include: { user: true },
  });

  res.json(posts);
};

export const getPostById = async (req, res) => {
  const id = Number(req.params.id);

  const post = await prisma.post.findUnique({
    where: { id },
    include: { user: true },
  });

  if (!post) return res.status(404).json({ error: "Post not found" });

  res.json(post);
};

export const updatePost = async (req, res) => {
  const id = Number(req.params.id);

  const post = await prisma.post.update({
    where: { id },
    data: req.body,
  });

  res.json(post);
};

export const deletePost = async (req, res) => {
  const id = Number(req.params.id);

  await prisma.post.delete({ where: { id } });

  res.json({ message: "Post deleted" });
};
