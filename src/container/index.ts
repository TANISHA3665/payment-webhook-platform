import { prisma } from "../lib/prisma.js";
import { PrismaOrderRepository } from "../repositories/prisma-order.repository.js";

import { OrderService } from "../services/order.service.js";
import { CreateOrderHandler } from "../handlers/createOrder.js";

const orderRepository = new PrismaOrderRepository(prisma);
const orderService = new OrderService(orderRepository);

export const createOrderHandler = new CreateOrderHandler(orderService);
