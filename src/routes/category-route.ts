import { Router } from "express";
import { CategoryController } from "../controllers/category-controller.js";

const categoryRouter = Router();

const categoryController = new CategoryController();
categoryRouter.post("/create", categoryController.create);
categoryRouter.get("/", categoryController.listing);
categoryRouter.get("/:id", categoryController.getOne);
categoryRouter.put("/:id", categoryController.update);
categoryRouter.delete("/:id", categoryController.delete);

export default categoryRouter;
