import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// READ ALL
export const getMoods = async (req, res) => {
  const moods = await prisma.mood.findMany({
    orderBy: { id: "desc" },
    include: { user: true },
  });
  res.json(moods);
};

// CREATE
export const createMood = async (req, res) => {
  const { mood, note } = req.body;

  const newMood = await prisma.mood.create({
    data: {
      mood,
      note,
      userId: 1, // fixed user
      image: req.body.image || null
    },
  });

  res.json(newMood);
};

// UPDATE
export const updateMood = async (req, res) => {
  const { id } = req.params;
  const { mood, note } = req.body;

  const updated = await prisma.mood.update({
    where: { id: Number(id) },
    data: { mood, note },
  });

  res.json(updated);
};

// DELETE
export const deleteMood = async (req, res) => {
  const { id } = req.params;

  await prisma.mood.delete({
    where: { id: Number(id) },
  });

  res.json({ message: "Deleted" });
};
