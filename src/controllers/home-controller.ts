import moment from "moment";
import asyncHandler from "../libs/async-handler";
import { prisma } from "../libs/prisma";
import { ApiResponse } from "../libs/success-class-response";

export class HomeController {
  monthlySummary = asyncHandler(async (req, res) => {
    const userId = Number(req.userId);

    const currentMonth = req.query.current_month as string;

    const month = currentMonth || moment().format("YYYY-MM");
    const startOfMonth = moment(month, "YYYY-MM").startOf("month").toDate();
    const endOfMonth = moment(month, "YYYY-MM").endOf("month").toDate();

    const groupedData = await prisma.transaction.groupBy({
      by: ["transactionType"],
      where: {
        userId,
        createdAt: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
      _sum: {
        transactionAmount: true,
      },
    });

    const summary = {
      creditedTotal: 0,
      debitedTotal: 0,
      balanceTotal: 0,
    };

    groupedData.forEach((item) => {
      if (item.transactionType === "EXPENSE") {
        summary.debitedTotal = item._sum.transactionAmount ?? 0;
      } else if (item.transactionType === "INCOME") {
        summary.creditedTotal = item._sum.transactionAmount ?? 0;
      }
    });
    summary.balanceTotal = summary.creditedTotal - summary.debitedTotal;
    return res
      .status(200)
      .json(new ApiResponse("Monthly summary fetched successfully", summary));
  });
  monthlyExpenseBreakdown = asyncHandler(async (req, res) => {
    const userId = Number(req.userId);

    const currentMonth = req.query.current_month as string;

    const month = currentMonth || moment().format("YYYY-MM");
    const startOfMonth = moment(month, "YYYY-MM").startOf("month").toDate();
    const endOfMonth = moment(month, "YYYY-MM").endOf("month").toDate();

    const breakdown = await prisma.transaction.groupBy({
      by: ["categoryId"],
      where: {
        userId,
        createdAt: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
      _sum: {
        transactionAmount: true,
      },
    });

    const categories = await prisma.category.findMany({
      where: {
        id: {
          in: breakdown.map((b) => b.categoryId),
        },
      },
      select: {
        id: true,
        categoryTitle: true,
        categoryColor: true,
      },
    });
    const monthlyTotal = breakdown.reduce(
      (sum, b) => sum + (b._sum.transactionAmount ?? 0),
      0
    );

    const result = breakdown.map((b) => {
      const totalAmount = b._sum.transactionAmount ?? 0;
      const category = categories.find((c) => c.id === b.categoryId);

      return {
        categoryId: b.categoryId,
        categoryName: category?.categoryTitle,
        categoryColor: category?.categoryColor,
        totalAmount,
        percentage:
          monthlyTotal > 0
            ? Number(((totalAmount / monthlyTotal) * 100).toFixed(2))
            : 0,
      };
    });

    return res
      .status(200)
      .json(
        new ApiResponse(
          "Monthly expense breakdown fetched successfully",
          result
        )
      );
  });
  recentTransactions = asyncHandler(async (req, res) => {
    const userId = Number(req.userId);

    const data = await prisma.transaction.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
      include: {
        category: true,
      },
    });

    return res
      .status(200)
      .json(new ApiResponse("Recent transactions fetched successfully", data));
  });
}
