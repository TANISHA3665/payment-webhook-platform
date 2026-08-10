import { randomUUID } from "crypto";

import { IPaymentRepository } from "../repositories/payment.repository.js";
import { Payment } from "../types/payment/Payment.js";
import { PaymentStatus } from "../types/payment/PaymentStatus.js";
import { PaymentGateway } from "../types/payment/PaymentGateway.js";

export class PaymentService {
  constructor(
    private paymentRepository: IPaymentRepository,
    private paymentGateway: PaymentGateway,
  ) {}

  async createPayment(
    orderId: string,
    amount: number,
    currency: string,
  ): Promise<Payment> {
    const payment: Payment = {
      id: randomUUID(),
      orderId,
      provider: this.paymentGateway.provider,
      providerPaymentId: undefined,
      amount,
      currency,
      status: PaymentStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const gatewayResult = await this.paymentGateway.createPayment({
      paymentId: payment.id,
      amount: payment.amount,
      currency: payment.currency,
    });

    payment.providerPaymentId = gatewayResult.providerPaymentId;

    return this.paymentRepository.save(payment);
  }
}
