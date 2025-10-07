import { Request, Response, NextFunction } from "express";
import { OrderInput } from "../types";

export function validateOrder(req: Request, res: Response, next: NextFunction) {
	const body = req.body as Partial<OrderInput>;

	if (!body || typeof body !== "object") {
		return res.status(400).json({ error: "Invalid body" });
	}

	if (
		!body.customerId ||
		typeof body.customerId !== "string" ||
		body.customerId.trim().length === 0
	) {
		return res.status(400).json({ error: "customerId обязателен" });
	}

	if (!Array.isArray(body.items) || body.items.length === 0) {
		return res.status(400).json({ error: "Заказ должен содержать хотя бы один товар" });
	}

	for (let i = 0; i < body.items.length; i++) {
		const it = body.items[i] as any;
		if (!it || typeof it !== "object") {
			return res.status(400).json({ error: `items[${i}] должен быть объектом` });
		}
		if (!it.productId || typeof it.productId !== "string") {
			return res.status(400).json({ error: `items[${i}].productId обязателен` });
		}
		if (typeof it.qty !== "number" || !Number.isFinite(it.qty) || it.qty <= 0) {
			return res.status(400).json({ error: `items[${i}].qty должно быть положительным числом` });
		}
		if (typeof it.price !== "number" || !Number.isFinite(it.price) || it.price < 0) {
			return res.status(400).json({ error: `items[${i}].price должно быть положителныи числом` });
		}
	}

	next();
}
