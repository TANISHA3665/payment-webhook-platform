import { PrismaClient } from "@prisma/client";
import { IOrderRepository, Order } from "./IOrderRepository";

export class PrismaOrderRepository implements IOrderRepository {
  constructor(private prisma: PrismaClient) {}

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

    return {
      id: createdOrder.id,
      amount: createdOrder.amount,
      currency: createdOrder.currency,
      status: createdOrder.status,
      createdAt: createdOrder.createdAt,
    };
  }

  async updateStatus(id: string, status: string): Promise<void> {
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

    return {
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      status: order.status,
      createdAt: order.createdAt,
    };
  }

  async getAll(): Promise<Order[]> {
    const orders = await this.prisma.order.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return orders.map((order) => ({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      status: order.status,
      createdAt: order.createdAt,
    }));
  }
}
