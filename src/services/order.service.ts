import { randomUUID } from "crypto";
import { IOrderRepository } from "../repositories/order.repository.js";
import { OrderStatus } from "../types/order/OrderStatus.js";
import { Order } from "../types/order/Order.js";
import { PaymentService } from "./payment.service.js";
export class OrderService {
  constructor(
    private orderRepository: IOrderRepository,
    private paymentService: PaymentService,
  ) {}

  async createOrder(amount: number, currency: string): Promise<Order> {
    const order: Order = {
      id: randomUUID(),
      amount,
      currency,
      status: OrderStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const savedOrder = await this.orderRepository.save(order);

    await this.paymentService.createPayment(
      savedOrder.id,
      "demo-provider",
      savedOrder.amount,
      savedOrder.currency,
    );

    return savedOrder;
  }
}
