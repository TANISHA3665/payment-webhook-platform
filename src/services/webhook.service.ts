import { randomUUID } from "crypto";

import { IWebhookRepository } from "../repositories/webhook.repository.js";
import { IPaymentRepository } from "../repositories/payment.repository.js";
import { IOrderRepository } from "../repositories/order.repository.js";
import { WebhookPayload } from "../types/webhook/WebhookPayload.js";
import { WebhookStatus } from "../types/webhook/WebhookStatus.js";
import { OrderStatus } from "../types/order/OrderStatus.js";
import { IUnitOfWork } from "../repositories/unit-of-work.js";
import { PaymentStatus } from "../types/payment/PaymentStatus.js";
export class WebhookService{
    constructor(
        private unitOfWork: IUnitOfWork,
        private webhookRepository: IWebhookRepository,
    ) {}

    async processWebhook(payload: WebhookPayload): Promise<void> {

        const webhook = await this.webhookRepository.getOrCreate({
            id: randomUUID(),
            eventId: payload.eventId,
            eventType: payload.eventType,
            payload,
            status: WebhookStatus.RECEIVED,
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        if(webhook.status === WebhookStatus.PROCESSED) {
            return;
        }

        const claimed = await this.webhookRepository.claimForProcessing(webhook.id);

        if(!claimed) {
            return;
        }

        try {
            await this.unitOfWork.execute(async ({payments, orders, webhooks}) => {
                await payments.updateStatus(
                    payload.paymentId,
                    payload.status
                );

                await orders.updateStatus(
                    payload.orderId,
                    this.getOrderStatus(payload.status)
                );

                await webhooks.updateStatus(
                    webhook.id,
                    WebhookStatus.PROCESSED
                );
            });
        } catch (error) {
            // Return the webhook to RECEIVED so itcan be retried.
            await this.webhookRepository.updateStatus(
                webhook.id,
                WebhookStatus.RECEIVED
            );

            throw error;
        }
    }

    private getOrderStatus(paymentStatus: PaymentStatus): OrderStatus {
        switch(paymentStatus) {
            case PaymentStatus.SUCCESS:
                return OrderStatus.SUCCESS;
            
            case PaymentStatus.FAILED:
                return OrderStatus.FAILED;

            default:
                return OrderStatus.PENDING;
        }
    }
}