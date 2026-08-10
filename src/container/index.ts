import { prisma } from "../lib/prisma.js";

import { PrismaOrderRepository } from "../repositories/prisma-order.repository.js";
import { PrismaPaymentRepository } from "../repositories/prisma-payment.repository.js";
import { OrderService } from "../services/order.service.js";
import { PaymentService } from "../services/payment.service.js";
import { WebhookService } from "../services/webhook.service.js";
import { CreateOrderHandler } from "../handlers/createOrder.js";
import { PrismaWebhookRepository } from "../repositories/prisma-webhook-repository.js";
import { PrismaUnitOfWork } from "../infrastructure/database/prisma-unit-of-work.js";
import { SimulatedPaymentGateway } from "../infrastructure/payment/simulated-payment-gateway.js";

const orderRepository = new PrismaOrderRepository(prisma);
const paymentRepository = new PrismaPaymentRepository(prisma);
const webhookRepository = new PrismaWebhookRepository(prisma);
const paymentGateway = new SimulatedPaymentGateway();
const unitOfWork = new PrismaUnitOfWork(prisma);

const paymentService = new PaymentService(paymentRepository, paymentGateway);
const orderService = new OrderService(orderRepository, paymentService);
const webhookService = new WebhookService(unitOfWork, webhookRepository);

export const createOrderHandler = new CreateOrderHandler(orderService);
