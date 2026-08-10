import { IOrderRepository } from "./order.repository.js";
import { IPaymentRepository } from "./payment.repository.js";
import { IWebhookRepository } from "./webhook.repository.js";

export interface IUnitOfWork {
    execute<T>(
        work: (repositories: {
            orders: IOrderRepository;
            payments: IPaymentRepository;
            webhooks: IWebhookRepository;
        }) => Promise<T>
    ): Promise<T>;
}