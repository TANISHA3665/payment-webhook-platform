import { randomUUID } from "crypto";
import type {
  CreatePaymentInput,
  CreatePaymentResult,
  PaymentGateway,
} from "../../types/payment/PaymentGateway.js";
import type { PaymentGatewayEvent } from "../../types/payment/PaymentGatewayEvent.js";

import { PaymentStatus } from "../../types/payment/PaymentStatus.js";

interface SimulatedPayment {
  paymentId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
}

export class SimulatedPaymentGateway implements PaymentGateway {
  readonly provider = "SIMULATED";

  private payments = new Map<string, SimulatedPayment>();

  async createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
    const providerPaymentId = `sim_pay_${randomUUID()}`;

    this.payments.set(providerPaymentId, {
      paymentId: input.paymentId,
      amount: input.amount,
      currency: input.currency,
      status: PaymentStatus.PENDING,
    });

    return {
      providerPaymentId,
      status: PaymentStatus.PENDING,
    };
  }

  async simulatePaymentResult(
    providerPaymentId: string,
    status: PaymentStatus,
  ): Promise<PaymentGatewayEvent> {
    const payment = this.payments.get(providerPaymentId);

    if (!payment) {
      throw new Error(`Simulated payment not found: ${providerPaymentId}`);
    }

    payment.status = status;

    return {
      eventId: `evt_${randomUUID()}`,
      provider: this.provider,
      providerPaymentId,
      status,
      occurredAt: new Date(),
    };
  }
}
