import { Router } from "express";
import categoryRouter from "./category-route.js";
import transactionRouter from "./transaction-route.js";
import homeRouter from "./home-route.js";
import authRouter from "./auth-route.js";
import { authMiddleware } from "../middlewares/auth-middleware.js";

const mainRouter = Router();

mainRouter.use("/auth", authRouter);
mainRouter.use(authMiddleware);

const routes = [
  { path: "/category", route: categoryRouter },
  { path: "/transaction", route: transactionRouter },
  { path: "/home", route: homeRouter },
];

routes.forEach((r) => {
  mainRouter.use(r.path, r.route);
});

export default mainRouter;
