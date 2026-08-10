import { PrismaClient } from "@prisma/client";
import { IUnitOfWork } from "../../repositories/unit-of-work.js";
import { PrismaOrderRepository } from "../../repositories/prisma-order.repository.js";
import { PrismaPaymentRepository } from "../../repositories/prisma-payment.repository.js";
import { PrimsaWebhookRepository } from "../../repositories/prisma-webhook-repository.js";
import { IOrderRepository } from "../../repositories/order.repository.js";
import { IPaymentRepository } from "../../repositories/payment.repository.js";
import { IWebhookRepository } from "../../repositories/webhook.repository.js";

export class PrismaUnitOfWork implements IUnitOfWork {
    constructor(private prisma: PrismaClient) {}

    async execute<T>(
        work: (repositories: {
            orders: IOrderRepository;
            payments: IPaymentRepository;
            webhooks: IWebhookRepository;
        }) => Promise<T>
    ): Promise<T> {
        return this.prisma.$transaction(async (tx) => {
            const orders = new PrismaOrderRepository(tx);
            const payments = new PrismaPaymentRepository(tx);
            const webhooks = new PrimsaWebhookRepository(tx);

            return work({
                orders,
                payments,
                webhooks,
            });
        });
    }
}