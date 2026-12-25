/**
 * Error details included on failed AI Gateway webhook events.
 */
export type GatewayWebhookError = {
  readonly message: string;
  readonly type?: string;
  readonly code?: string;
  readonly [key: string]: unknown;
};
/**
 * Common fields present on asynchronous AI Gateway job webhook payloads.
 */
type GatewayAsyncJobWebhookDataBase = {
  readonly jobId: string;
  readonly modelId?: string;
  readonly createdAt?: number;
  readonly completedAt?: number;
  readonly [key: string]: unknown;
};
/**
 * Terminal webhook events delivered for AI Gateway batch jobs.
 */
export type GatewayBatchWebhookEvent = {
  readonly type: 'batch.completed';
  readonly createdAt?: string;
  readonly data: GatewayAsyncJobWebhookDataBase & {
    readonly status: 'completed';
  };
} | {
  readonly type: 'batch.failed';
  readonly createdAt?: string;
  readonly data: GatewayAsyncJobWebhookDataBase & {
    readonly status: 'failed';
    readonly error?: GatewayWebhookError;
  };
} | {
  readonly type: 'batch.cancelled';
  readonly createdAt?: string;
  readonly data: GatewayAsyncJobWebhookDataBase & {
    readonly status: 'cancelled';
  };
};
/**
 * Terminal webhook events delivered for AI Gateway asynchronous video jobs.
 */
export type GatewayVideoWebhookEvent = {
  readonly type: 'video.generation.completed';
  readonly createdAt?: string;
  readonly data: GatewayAsyncJobWebhookDataBase & {
    readonly status: 'completed';
  };
} | {
  readonly type: 'video.generation.failed';
  readonly createdAt?: string;
  readonly data: GatewayAsyncJobWebhookDataBase & {
    readonly status: 'failed';
    readonly error?: GatewayWebhookError;
  };
} | {
  readonly type: 'video.generation.cancelled';
  readonly createdAt?: string;
  readonly data: GatewayAsyncJobWebhookDataBase & {
    readonly status: 'cancelled';
  };
};
/**
 * Verified AI Gateway webhook event returned by {@link verifyGatewayWebhook}.
 */
export type GatewayWebhookEvent = GatewayBatchWebhookEvent | GatewayVideoWebhookEvent;
/**
 * Options for {@link verifyGatewayWebhook}.
 */
export type VerifyGatewayWebhookOptions = {
  /**
   * Incoming webhook `Request` sent by AI Gateway.
   * The raw request body is read once with a size limit before verification.
   */
  request: Request;
  /**
   * Signing secret returned by AI Gateway when the asynchronous job started
   * (`providerMetadata.gateway.asyncJob.webhookSigningSecret`).
   */
  secret: string;
  /**
   * Maximum allowed difference in seconds between the signature timestamp and
   * the current time (in either direction). Set to `Infinity` to disable age
   * checks.
   *
   * @default 300 (5 minutes)
   */
  maxAgeSeconds?: number;
  /**
   * Maximum allowed raw request body size in bytes. Requests exceeding this
   * limit are rejected with a 413 {@link GatewayWebhookVerificationError}.
   *
   * @default 65536 (64 KiB)
   */
  maxBodyBytes?: number;
};
/**
 * Verifies an incoming AI Gateway webhook request and returns the parsed,
 * typed webhook event.
 *
 * Checks the `x-ai-gateway-signature` header (`t=<unix seconds>,v1=<hex>`)
 * against a size-bounded raw request body using HMAC-SHA256 via Web Crypto,
 * enforces the timestamp tolerance window, and parses the JSON payload.
 *
 * Throws {@link GatewayWebhookVerificationError} when verification fails
 * (`statusCode` is `401` for signature/timestamp failures, `413` for oversized
 * payloads, and `400` for malformed bodies).
 */
export declare function verifyGatewayWebhook({ request, secret, maxAgeSeconds, maxBodyBytes }: VerifyGatewayWebhookOptions): Promise<GatewayWebhookEvent>;
export {};
//# sourceMappingURL=gateway-webhook.d.ts.map