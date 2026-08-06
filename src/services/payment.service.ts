import { randomUUID } from "crypto";

import { IPaymentRepository } from "../repositories/payment.repository.js";
import { Payment } from "../types/payment/Payment.js";
import { PaymentStatus } from "../types/payment/PaymentStatus.js";

export class PaymentService {
  constructor(private paymentRepository: IPaymentRepository) {}

  async createPayment(
    orderId: string,
    provider: string,
    amount: number,
    currency: string,
  ): Promise<Payment> {
    const payment: Payment = {
      id: randomUUID(),
      orderId,
      provider,
      providerPaymentId: undefined,
      amount,
      currency,
      status: PaymentStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return this.paymentRepository.save(payment);
  }
}
