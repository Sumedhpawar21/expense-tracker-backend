import { Router } from "express";
import { HomeController } from "../controllers/home-controller";

const homeRouter = Router();
const homeController = new HomeController();
homeRouter.get("/monthly-summary", homeController.monthlySummary);
homeRouter.get(
  "/monthly-expense-breakdown",
  homeController.monthlyExpenseBreakdown
);
homeRouter.get("/recent-transactions", homeController.recentTransactions);

export default homeRouter;
