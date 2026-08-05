import { OrderStatus } from "../types/order/OrderStatus.js";

export interface Order {
  id: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrderRepository {
  save(order: Order): Promise<Order>;

  updateStatus(id: string, status: OrderStatus): Promise<void>;

  findById(id: string): Promise<Order | undefined>;

  getAll(): Promise<Order[]>;
}
