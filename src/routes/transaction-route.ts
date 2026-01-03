import { Router } from "express";
import { TransactionController } from "../controllers/transaction-controller";

const transactionRouter = Router();
const transactionController = new TransactionController();

transactionRouter.get("/", transactionController.listing);
transactionRouter.get("/:id", transactionController.getOne);
transactionRouter.post("/create", transactionController.create);
transactionRouter.put("/:id", transactionController.update);
transactionRouter.delete("/:id", transactionController.delete);

export default transactionRouter;
