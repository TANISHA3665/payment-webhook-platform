import { IWebhookRepository } from "../repositories/webhook.repository.js";
import { IPaymentRepository } from "../repositories/payment.repository.js";
import { IOrderRepository } from "../repositories/order.repository.js";

export class WebhookService{
    constructor(
    private webhookRepository: IWebhookRepository,
    private paymentRepository: IPaymentRepository,
    private orderRepository: IOrderRepository
) {}
}