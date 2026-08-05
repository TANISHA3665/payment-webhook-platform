import { randomUUID } from "crypto";
import { IOrderRepository, Order } from "../repositories/order-repository.js";
import { OrderStatus } from "../types/order/OrderStatus.js";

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
