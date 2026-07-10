export type NotificationRequest = {
  walletAddress?: string;
  email?: string;
  topics: string[];
  channel: "in_app" | "email" | "webhook";
};

export async function createNotificationSubscription(request: NotificationRequest) {
  // TODO: Wire to email provider or durable notification table when credentials are supplied.
  return {
    id: `notification-${Date.now()}`,
    status: "queued_for_provider_configuration" as const,
    request
  };
}
