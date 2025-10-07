import { Request, Response } from "express";
import {
	createOrder,
	getOrderAll,
	getOrderById,
	getWeeklyAnalytics,
	toOrderView,
} from "../services/order.service";
import { OrderInput } from "../types";

//  создать заказ
export async function create(req: Request, res: Response) {
	const input = req.body as OrderInput;
	const order = createOrder(input);
	const view = toOrderView(order);
	return res.status(200).json({ ...view });
}

// получит один заказ
export async function get(req: Request, res: Response) {
	const id = Number(req.params.id);
	if (!Number.isInteger(id) || id <= 0) {
		return res.status(400).json({ error: "Не правильный id" });
	}
	const order = getOrderById(id);
	if (!order) {
		return res.status(404).json({ error: "Order не найден" });
	}
	const view = toOrderView(order);
	return res.json(view);
}

// получит все заказы
export async function getAll(req: Request, res: Response) {
	const order = getOrderAll();
	if (!order) {
		return res.status(404).json({ error: "Order не найден" });
	}
	const orderNew = order.map((el) => toOrderView(el));
	return res.json(orderNew);
}

// аналитика
export async function analytics(req: Request, res: Response) {
	const analytics = getWeeklyAnalytics();
	return res.json(analytics);
}
