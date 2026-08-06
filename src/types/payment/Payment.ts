import { PaymentStatus } from "./PaymentStatus.js";

export interface Payment {
  id: string;
  orderId: string;
  provider: string;
  providerPaymentId?: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
}
