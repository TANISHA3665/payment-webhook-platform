import type { PaymentStatus } from "./PaymentStatus.js";
import { PaymentGatewayEvent } from "./PaymentGatewayEvent.js";

export interface CreatePaymentInput {
  paymentId: string;
  amount: number;
  currency: string;
}

export interface CreatePaymentResult {
  providerPaymentId: string;
  status: PaymentStatus;
}

export interface PaymentGateway {
  readonly provider: string;

  createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult>;

  simulatePaymentResult(
    providerPaymentId: string,
    status: PaymentStatus,
  ): Promise<PaymentGatewayEvent>;
}
