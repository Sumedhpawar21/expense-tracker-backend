import { calculateSkip } from "../helpers/pagination-helper";
import { prisma } from "../libs/prisma";

export class CategoryService {
  add = async (payload: any) => {
    const data = await prisma.category.create({
      data: payload,
    });
    return data;
  };
  get = async (page: number, limit: number, where: any) => {
    const skip = calculateSkip(page, limit);
    const data = await prisma.category.findMany({
      where,
      skip: skip,
      take: limit,
    });
    const total = await prisma.category.count({ where });
    return { categories: data, total, page, limit };
  };
  getOne = async (categoryId: number, userId: number) => {
    const data = await prisma.category.findUnique({
      where: { id: categoryId, userId: userId },
    });
    return data;
  };
  update = async (payload: any, categoryId: number) => {
    const data = await prisma.category.update({
      where: { id: categoryId },
      data: payload,
    });
    return data;
  };
  delete = async (categoryId: number, userId: number) => {
    const data = await prisma.category.delete({
      where: { id: categoryId, userId: userId },
    });
    return data;
  };
}
