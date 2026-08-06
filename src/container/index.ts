import { prisma } from "../lib/prisma.js";

import { PrismaOrderRepository } from "../repositories/prisma-order.repository.js";
import { PrismaPaymentRepository } from "../repositories/prisma-payment.repository.js";
import { OrderService } from "../services/order.service.js";
import { PaymentService } from "../services/payment.service.js";
import { CreateOrderHandler } from "../handlers/createOrder.js";

const orderRepository = new PrismaOrderRepository(prisma);
const paymentRepository = new PrismaPaymentRepository(prisma);

const paymentService = new PaymentService(paymentRepository);
const orderService = new OrderService(orderRepository, paymentService);

export const createOrderHandler = new CreateOrderHandler(orderService);
