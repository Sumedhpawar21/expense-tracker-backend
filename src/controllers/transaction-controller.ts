import { Request } from "express";
import asyncHandler from "../libs/async-handler";
import { TransactionService } from "../services/transaction-service";
import { ApiResponse } from "../libs/success-class-response";
import {
  createTransactionSchema,
  editTransactionSchema,
} from "../validations/transaction-validation";
import { ErrorHandler } from "../libs/error-class";

export class TransactionController {
  transactionService: TransactionService;
  constructor() {
    this.transactionService = new TransactionService();
  }
  listing = asyncHandler(
    async (
      req: Request<
        {},
        {},
        {
          page: number;
          limit: number;
          search: string;
          transaction_type: "INCOME" | "EXPENSE";
          category_id: number;
        }
      >,
      res
    ) => {
      const userId = Number(req.userId);

      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const search = String(req.query.search || "").trim();
      const transaction_type = req.query.transaction_type;
      const category_id = Number(req.query.category_id);
      let where: any = {
        userId,
      };
      if (search) {
        where = {
          transactionTitle: {
            contains: search,
          },
        };
      }
      if (transaction_type) {
        where = {
          transactionType: transaction_type,
        };
      }
      if (!isNaN(category_id)) {
        where = {
          category: {
            id: category_id,
          },
        };
      }
      const data = await this.transactionService.get(page, limit, where);
      return res
        .status(200)
        .json(new ApiResponse("Transactions fetched Successfully", data));
    }
  );
  create = asyncHandler(async (req, res) => {
    const userId = Number(req.userId);
    const {
      transaction_title,
      transaction_description,
      transaction_type,
      transaction_amount,
      category_id,
    } = createTransactionSchema.parse(req.body);
    const payload = {
      transactionTitle: transaction_title,
      transactionDescription: transaction_description,
      transactionType: transaction_type,
      transactionAmount: transaction_amount,
      categoryId: category_id,
      userId,
    };
    const data = await this.transactionService.add(payload);

    return res
      .status(201)
      .json(new ApiResponse("Transaction created Successfully", data));
  });
  getOne = asyncHandler(async (req, res, next) => {
    const userId = Number(req.userId);
    const transactionId = Number(req.params.id);
    if (isNaN(transactionId)) {
      if (isNaN(transactionId)) {
        return next(new ErrorHandler("transaction_id not provided", 400));
      }
    }
    const data = await this.transactionService.getOne(transactionId, userId);
    return res
      .status(200)
      .json(new ApiResponse("Transaction fetched Successfully", data));
  });
  update = asyncHandler(async (req, res, next) => {
    const userId = Number(req.userId);

    const transactionId = Number(req.params.id);
    if (isNaN(transactionId)) {
      return next(new ErrorHandler("transactionId not provided", 400));
    }
    const {
      transaction_title,
      transaction_description,
      transaction_type,
      transaction_amount,
      category_id,
    } = editTransactionSchema.parse(req.body);
    const payload = {
      transactionTitle: transaction_title,
      transactionDescription: transaction_description,
      transactionType: transaction_type,
      transactionAmount: transaction_amount,
      categoryId: category_id,
    };
    const data = await this.transactionService.update(
      payload,
      transactionId,
      userId
    );

    return res
      .status(201)
      .json(new ApiResponse("Category updated Successfully", data));
  });
  delete = asyncHandler(async (req, res, next) => {
    const userId = Number(req.userId);

    const transactionId = Number(req.params.id);
    if (isNaN(transactionId)) {
      return next(new ErrorHandler("transaction_id not provided", 400));
    }
    const data = await this.transactionService.delete(transactionId, userId);
    return res
      .status(200)
      .json(new ApiResponse("transaction deleted Successfully"));
  });
}
