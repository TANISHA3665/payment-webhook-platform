import { Prisma, PrismaClient, Webhook as PrismaWebHook } from "@prisma/client";

import { IWebhookRepository } from "./webhook.repository.js";
import { Webhook } from "../types/webhook/Webhook.js";
import { WebhookStatus } from "../types/webhook/WebhookStatus.js";
import { WebhookPayload } from "../types/webhook/WebhookPayload.js";
import { PrismaTransaction } from "../lib/prisma.types.js";
export class PrismaWebhookRepository implements IWebhookRepository {
  constructor(private prisma: PrismaClient | PrismaTransaction) {}

  private toDomain(webhook: PrismaWebHook): Webhook {
    return {
      id: webhook.id,
      eventId: webhook.eventId,
      eventType: webhook.eventType,
      payload: webhook.payload as unknown as WebhookPayload,
      status: webhook.status as WebhookStatus,
      createdAt: webhook.createdAt,
      updatedAt: webhook.updatedAt,
    };
  }

  async save(webhook: Webhook): Promise<Webhook> {
    const createdWebhook = await this.prisma.webhook.create({
      data: {
        id: webhook.id,
        eventId: webhook.eventId,
        eventType: webhook.eventType,
        payload: webhook.payload as unknown as Prisma.InputJsonValue,
        status: webhook.status,
      },
    });

    return this.toDomain(createdWebhook);
  }

  async findByEventId(eventId: string): Promise<Webhook | undefined> {
    const webhook = await this.prisma.webhook.findUnique({
      where: {
        eventId,
      },
    });

    if (!webhook) {
      return undefined;
    }

    return this.toDomain(webhook);
  }

  async getOrCreate(webhook: Webhook): Promise<Webhook> {
    const existingWebhook = await this.findByEventId(webhook.eventId);

    if (existingWebhook) {
      return existingWebhook;
    }

    try {
      return await this.save(webhook);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        const existingWebhook = await this.findByEventId(webhook.eventId);

        if (existingWebhook) {
          return existingWebhook;
        }
      }

      throw error;
    }
  }

  async updateStatus(id: string, status: WebhookStatus): Promise<void> {
    await this.prisma.webhook.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });
  }

  async claimForProcessing(id: string): Promise<boolean> {
    const result = await this.prisma.webhook.updateMany({
      where: {
        id,
        status: WebhookStatus.RECEIVED,
      },
      data: {
        status: WebhookStatus.PROCESSING,
      },
    });

    return result.count === 1;
  }
}
