export type OrderItem = {
	productId: string;
	qty: number;
	price: number;
};

export type OrderInput = {
	customerId: string;
	items: OrderItem[];
};

export type Order = {
	id: number;
	customerId: string;
	items: OrderItem[];
	createdAt: Date;
};

export type OrderView = {
	id: number;
	customerId: string;
	createdAt: Date;

	items: OrderItem[];
	totalAmount: number;
	isBigOrder: boolean;
};

export type WeeklyAnalytics = {
	ordersCount: number;
	totalAmount: number;
	bigOrdersCount: number;
	uniqueCustomers: number;
};
