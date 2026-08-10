import { OrderStatus } from "../types/order/OrderStatus.js";
import { Order } from "../types/order/Order.js";

export interface IOrderRepository {
  save(order: Order): Promise<Order>;

  updateStatus(id: string, status: OrderStatus): Promise<void>;

  findById(id: string): Promise<Order | undefined>;

  getAll(): Promise<Order[]>;
}
