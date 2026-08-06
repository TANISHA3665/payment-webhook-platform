import { OrderStatus } from "./OrderStatus.js";

export interface Order {
  id: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}
