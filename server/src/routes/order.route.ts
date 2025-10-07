import { Request, Response, Router } from "express";
import { analytics, create, get, getAll } from "../controllers/order.controller";
import { validateOrder } from "../middlewares/validateOrder";

export const ordersRouter = Router();

// POST /orders — создать заказ
ordersRouter.post("/orders", validateOrder, create);

// GET /orders/:id — получить заказ по ID
ordersRouter.get("/orders", getAll);

// GET /orders/:id — получить заказ по ID
ordersRouter.get("/orders/:id", get);

// GET /analytics/weekly — аналитика за 7 дней
ordersRouter.get("/analytics/weekly", analytics);

export default ordersRouter;
