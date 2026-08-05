import { randomUUID } from "crypto";
import { IOrderRepository, Order } from "../repositories/IOrderRepository";
import { OrderStatus } from "../types/order/OrderStatus";

export class OrderService {
  constructor(private repository: IOrderRepository) {}

  async createOrder(amount: number, currency: string): Promise<Order> {
    const order: Order = {
      id: randomUUID(),
      amount,
      currency,
      status: OrderStatus.PENDING,
      createdAt: new Date(),
    };

    await this.repository.save(order);

    return order;
  }
}
