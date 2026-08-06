import { Payment } from "../types/payment/Payment.js";
import { PaymentStatus } from "../types/payment/PaymentStatus.js";

export interface IPaymentRepository {
  save(payment: Payment): Promise<Payment>;

  findById(id: string): Promise<Payment | undefined>;

  findByOrderId(orderId: string): Promise<Payment[]>;

  updateStatus(
    id: string,
    status: PaymentStatus,
    providerPaymentId?: string,
  ): Promise<void>;
}
