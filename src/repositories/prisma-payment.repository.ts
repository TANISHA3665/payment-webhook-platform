import { PrismaClient } from "@prisma/client";

import { IPaymentRepository } from "./payment.repository.js";
import { Payment } from "../types/payment/Payment.js";
import { PaymentStatus } from "../types/payment/PaymentStatus.js";
import { PrismaTransaction } from "../lib/prisma.types.js";

export class PrismaPaymentRepository implements IPaymentRepository {
  constructor(private prisma: PrismaClient | PrismaTransaction) {}

  private toDomain(payment: {
    id: string;
    orderId: string;
    provider: string;
    providerPaymentId: string | null;
    amount: number;
    currency: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
  }): Payment {
    return {
      id: payment.id,
      orderId: payment.orderId,
      provider: payment.provider,
      providerPaymentId: payment.providerPaymentId ?? undefined,
      amount: payment.amount,
      currency: payment.currency,
      status: payment.status as PaymentStatus,
      createdAt: payment.createdAt,
      updatedAt: payment.updatedAt,
    };
  }

  async save(payment: Payment): Promise<Payment> {
    const createdPayment = await this.prisma.payment.create({
      data: {
        id: payment.id,
        orderId: payment.orderId,
        provider: payment.provider,
        providerPaymentId: payment.providerPaymentId,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
      },
    });

    return this.toDomain(createdPayment);
  }

  async findById(id: string): Promise<Payment | undefined> {
    throw new Error("Not implemented");
  }

  async findByOrderId(orderId: string): Promise<Payment[]> {
    throw new Error("Not implemented");
  }

  async updateStatus(
    id: string,
    status: PaymentStatus,
    providerPaymentId?: string,
  ): Promise<void> {
    await this.prisma.payment.update({
      where: {
        id,
      },
      data: {
        status,
        ...(providerPaymentId && {
          providerPaymentId,
        }),
      },
    });
  }
}
