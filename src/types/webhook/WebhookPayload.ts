import { PaymentStatus } from "../payment/PaymentStatus.js";

export interface WebhookPayload {
  eventId: string;
  eventType: string;
  orderId: string;
  paymentId: string;
  status: PaymentStatus;
}
