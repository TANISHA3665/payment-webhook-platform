export interface PaymentRepository {
  create(payment: {
    orderId: string;
    provider: string;
    amount: number;
    currency: string;
    status: string;
    providerPaymentId?: string;
  }): Promise<void>;

  findById(id: string): Promise<any | null>;

  updateStatus(
    id: string,
    status: string,
    providerPaymentId?: string,
  ): Promise<void>;
}
