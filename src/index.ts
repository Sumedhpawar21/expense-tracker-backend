import express, { Application, Request, Response } from "express";
import "dotenv/config";
import morgan from "morgan";

//routes
import mainRouter from "./routes/main-route.js";
//middlewares
import { errorMiddleware } from "./middlewares/error-middleware.js";

const PORT = process.env.PORT || 8000;
const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.get("/", (_, res: Response) => {
  res.send("expense tracker server healthy");
});
app.use("/api", mainRouter);

app.use(errorMiddleware);
app.listen(PORT, () => {
  console.log(`Server is running on PORT:${PORT}`);
});
