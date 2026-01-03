import { calculateSkip } from "../helpers/pagination-helper";
import { prisma } from "../libs/prisma";

export class TransactionService {
  get = async (page: number, limit: number, where: any) => {
    const skip = calculateSkip(page, limit);
    const data = await prisma.transaction.findMany({
      where,
      skip: skip,
      take: limit,
      include: {
        category: true,
      },
    });
    const total = await prisma.transaction.count({ where });
    return { transactions: data, total, page, limit };
  };
  add = async (payload: any) => {
    const data = await prisma.transaction.create({
      data: payload,
    });
    return data;
  };
  getOne = async (transactionId: number, userId: number) => {
    const data = await prisma.transaction.findUnique({
      where: { id: transactionId, userId: userId },
      include: {
        category: true,
      },
    });
    return data;
  };
  update = async (payload: any, transactionId: number, userId: number) => {
    const data = await prisma.transaction.update({
      where: { id: transactionId, userId: userId },
      data: payload,
    });
    return data;
  };
  delete = async (transactionId: number, userId: number) => {
    const data = await prisma.transaction.delete({
      where: { id: transactionId, userId: userId },
    });
    return data;
  };
}
