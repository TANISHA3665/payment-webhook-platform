import { PaymentStatus } from "./PaymentStatus.js";

export interface PaymentGatewayEvent {
  eventId: string;
  provider: string;
  providerPaymentId: string;
  status: PaymentStatus;
  occurredAt: Date;
}
