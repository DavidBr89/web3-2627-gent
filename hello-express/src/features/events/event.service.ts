import { prisma } from "../../shared/lib/prisma.ts";

export const getAll = () => {
  return prisma.event.findMany();
};

export const getById = (id: number) => {
  return prisma.event.findUnique({
    where: {
      id: id,
    },
  });
};
