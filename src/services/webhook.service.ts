import { randomUUID } from "crypto";

import { IWebhookRepository } from "../repositories/webhook.repository.js";
import { IPaymentRepository } from "../repositories/payment.repository.js";
import { IOrderRepository } from "../repositories/order.repository.js";
import { WebhookPayload } from "../types/webhook/WebhookPayload.js";
import { WebhookStatus } from "../types/webhook/WebhookStatus.js";
import { OrderStatus } from "../types/order/OrderStatus.js";
export class WebhookService{
    constructor(
    private webhookRepository: IWebhookRepository,
    private paymentRepository: IPaymentRepository,
    private orderRepository: IOrderRepository
    ) {}

    async processWebhook(payload: WebhookPayload): Promise<void> {
        const existingWebhook = await this.webhookRepository.findByEventId(payload.eventId);

        if(existingWebhook) {
            if(existingWebhook.status === WebhookStatus.PROCESSED) {
                return;
            }
        }

        const webhook = existingWebhook ?? await this.webhookRepository.save({
            id: randomUUID(),
            eventId: payload.eventId,
            eventType: payload.eventType,
            payload,
            status: WebhookStatus.RECEIVED,
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        try {
            await this.paymentRepository.updateStatus(payload.paymentId, payload.status);

            await this.orderRepository.updateStatus(payload.orderId, this.getOrderStatus(payload.status));

            await this.webhookRepository.updateStatus(webhook.id, WebhookStatus.PROCESSED);
        } catch (error) {
            await this.webhookRepository.updateStatus(webhook.id, WebhookStatus.FAILED);

            throw error;
        }
    }

    private getOrderStatus(paymentStatus: string): OrderStatus {
        switch(paymentStatus) {
            case "SUCCESS":
                return OrderStatus.SUCCESS;
            
            case "FAILED":
                return OrderStatus.FAILED;

            default:
                return OrderStatus.FAILED;
        }
    }
}