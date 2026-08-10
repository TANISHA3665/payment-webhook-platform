import { Webhook } from "../types/webhook/Webhook.js";
import { WebhookStatus } from "../types/webhook/WebhookStatus.js";

export interface IWebhookRepository {
  save(webhook: Webhook): Promise<Webhook>;

  findByEventId(eventId: string): Promise<Webhook | undefined>;

  getOrCreate(webhook: Webhook): Promise<Webhook>;

  updateStatus(id: string, status: WebhookStatus): Promise<void>;

  claimForProcessing(id: string): Promise<boolean>;
}
