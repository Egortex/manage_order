import { Order } from "../types";

class MemoryDB {
	private orders: Order[] = [];
	private seq = 1;

	// создание
	create(order: Omit<Order, "id">): Order {
		const newOrder: Order = { id: this.seq++, ...order };
		this.orders.push(newOrder);
		return newOrder;
	}

	// поиск
	findById(id: number): Order | undefined {
		return this.orders.find((o) => o.id === id);
	}

	// вовзращает всё
	getAll(): Order[] {
		return this.orders;
	}
}

export const db = new MemoryDB();
