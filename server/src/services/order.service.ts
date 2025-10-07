import { Order, OrderInput, OrderView, WeeklyAnalytics } from "../types";
import { db } from "../storage/db";

const BIG_ORDER_THRESHOLD = 10_000;

export function calculateTotalAmount(items: Order["items"]): number {
	return items.reduce((sum, it) => sum + it.qty * it.price, 0);
}

export function isBigOrder(totalAmount: number): boolean {
	return totalAmount >= BIG_ORDER_THRESHOLD;
}

export function toOrderView(order: Order): OrderView {
	const totalAmount = calculateTotalAmount(order.items);
	return {
		id: order.id,
		customerId: order.customerId,
		items: order.items,
		createdAt: order.createdAt,
		totalAmount,
		isBigOrder: isBigOrder(totalAmount),
	};
}

export function createOrder(input: OrderInput): Order {
	// Где то здесь надо добавить проверку на дублирование
	const created = db.create({
		customerId: input.customerId,
		items: input.items,
		createdAt: new Date(),
	});
	return created;
}

export function getOrderById(id: number): Order | undefined {
	return db.findById(id);
}

export function getOrderAll(): Order[] | undefined {
	return db.getAll();
}

export function getWeeklyAnalytics(now: Date = new Date()): WeeklyAnalytics {
	const cutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
	const orders = db.getAll().filter((o) => o.createdAt >= cutoff);

	let ordersCount = 0;
	let totalAmount = 0;
	let bigOrdersCount = 0;
	const customers = new Set<string>();

	for (const o of orders) {
		ordersCount += 1;
		customers.add(o.customerId);
		const total = calculateTotalAmount(o.items);
		totalAmount += total;
		if (isBigOrder(total)) bigOrdersCount += 1;
	}

	return {
		// Количество заказов
		ordersCount,

		// общая сумма
		totalAmount,

		// количество крупных заказов
		bigOrdersCount,

		// уникальные клиенты
		uniqueCustomers: customers.size,
	};
}
