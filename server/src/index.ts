import cors from "cors";
import express, { Express } from "express";
import ordersRouter from "./routes/order.route";
import { errorHandler } from "./middlewares/errorHandler";
import { requestLogger } from "./middlewares/logger";

const app: Express = express();
const port = process.env.PORT || 3011;
app.use(express.json());
app.use(cors());
app.use(errorHandler);
app.use(requestLogger);

app.use("/api", ordersRouter);

app.listen(port, () => {
	console.log(`[server]: Server is running at http://localhost:${port}`);
});
