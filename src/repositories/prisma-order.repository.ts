import { PrismaClient } from "@prisma/client";
import { IOrderRepository } from "./order.repository.js";
import { OrderStatus } from "../types/order/OrderStatus.js";
import { Order } from "../types/order/Order.js";
import { PrismaTransaction } from "../lib/prisma.types.js";

export class PrismaOrderRepository implements IOrderRepository {
  constructor(private prisma: PrismaClient | PrismaTransaction) {}

  private toDomain(order: {
    id: string;
    amount: number;
    currency: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
  }): Order {
    return {
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      status: order.status as OrderStatus,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }
  async save(order: Order): Promise<Order> {
    const createdOrder = await this.prisma.order.create({
      data: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        status: order.status,
        createdAt: order.createdAt,
      },
    });

    return this.toDomain(createdOrder);
  }

  async updateStatus(id: string, status: OrderStatus): Promise<void> {
    await this.prisma.order.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });
  }

  async findById(id: string): Promise<Order | undefined> {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      return undefined;
    }

    return this.toDomain(order);
  }

  async getAll(): Promise<Order[]> {
    const orders = await this.prisma.order.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return orders.map((order) => this.toDomain(order));
  }
}
