import { prisma } from "../lib/prisma";
import { PrismaOrderRepository } from "../repositories/PrismaOrderRepository";

import { OrderService } from "../services/order.service";
import { CreateOrderHandler } from "../handlers/createOrder";

const orderRepository = new PrismaOrderRepository(prisma);
const orderService = new OrderService(orderRepository);

export const createOrderHandler = new CreateOrderHandler(orderService);
