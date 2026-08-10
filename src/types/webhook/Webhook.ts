import { WebhookStatus } from "./WebhookStatus.js";
import { WebhookPayload } from "./WebhookPayload.js";

export interface Webhook {
  id: string;
  eventId: string;
  eventType: string;
  payload: WebhookPayload;
  status: WebhookStatus;
  createdAt: Date;
  updatedAt: Date;
}
