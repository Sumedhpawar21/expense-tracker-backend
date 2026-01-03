import { Request, Response } from "express";
import { CategoryService } from "../services/category-service";
import { categorySchema } from "../validations/category-validation";
import asyncHandler from "../libs/async-handler";
import { ApiResponse } from "../libs/success-class-response";
import { ErrorHandler } from "../libs/error-class";

export class CategoryController {
  categoryService: CategoryService;
  constructor() {
    this.categoryService = new CategoryService();
  }
  create = asyncHandler(async (req, res) => {
    const userId = Number(req.userId);
    const { category_title, category_description, category_color } =
      categorySchema.parse(req.body);
    const payload = {
      categoryTitle: category_title,
      categoryDescription: category_description,
      categoryColor: category_color,
      userId,
    };
    const data = await this.categoryService.add(payload);

    return res
      .status(201)
      .json(new ApiResponse("Category created Successfully", data));
  });
  listing = asyncHandler(
    async (
      req: Request<{}, {}, { page: number; limit: number; search: string }>,
      res
    ) => {
      const userId = Number(req.userId);

      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const search = String(req.query.search || "").trim();
      let where: any = {
        userId,
      };
      if (search) {
        where = {
          categoryTitle: {
            contains: search,
            mode: "insensitive",
          },
        };
      }
      const data = await this.categoryService.get(page, limit, where);
      return res
        .status(200)
        .json(new ApiResponse("Category fetched Successfully", data));
    }
  );
  getOne = asyncHandler(async (req, res, next) => {
    const userId = Number(req.userId);

    const categoryId = Number(req.params.id);
    if (isNaN(categoryId)) {
      if (isNaN(categoryId)) {
        return next(new ErrorHandler("category_id not provided", 400));
      }
    }
    const data = await this.categoryService.getOne(categoryId, userId);
    return res
      .status(200)
      .json(new ApiResponse("Category fetched Successfully", data));
  });
  update = asyncHandler(async (req, res, next) => {
    const userId = Number(req.userId);

    const categoryId = Number(req.params.id);
    if (isNaN(categoryId)) {
      return next(new ErrorHandler("category_id not provided", 400));
    }
    const { category_title, category_description, category_color } =
      categorySchema.parse(req.body);
    const payload = {
      categoryTitle: category_title,
      categoryDescription: category_description,
      categoryColor: category_color,
      userId,
    };
    const data = await this.categoryService.update(payload, categoryId);

    return res
      .status(201)
      .json(new ApiResponse("Category updated Successfully", data));
  });
  delete = asyncHandler(async (req, res, next) => {
    const userId = Number(req.userId);

    const categoryId = Number(req.params.id);
    if (isNaN(categoryId)) {
      return next(new ErrorHandler("category_id not provided", 400));
    }
    const data = await this.categoryService.delete(categoryId, userId);
    return res
      .status(200)
      .json(new ApiResponse("Category deleted Successfully"));
  });
}
