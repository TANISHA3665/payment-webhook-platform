import { IOrderRepository, Order } from "./IOrderRepository";

export class InMemoryOrderRepository implements IOrderRepository {
    private orders: Order[] = [];
    
    async save(order: Order): Promise<Order> {
        this.orders.push(order);
        return order;
    }

    async findById(id: string): Promise<Order | undefined> {
        return this.orders.find((order) => order.id === id);
    }

    async getAll(): Promise<Order[]> {
        return this.orders;
    }
}