import { A as GatewaySpendReportParams, C as GatewayRerankingModelId, D as GatewayEmbeddingModelId, E as GatewayDecisionModelId, F as GatewayLanguageModelSpecification, M as GatewaySpendReportRow, N as GatewayCreditsResponse, O as GatewayGenerationInfo, P as GatewayLanguageModelEntry, S as GatewaySpeechModelId, T as GatewayExtractionModelId, _ as GatewayVideoModelId, b as GatewayRealtimeOptions, d as gateway, g as GatewayModelId, h as GatewayProviderOptions, j as GatewaySpendReportResponse, k as GatewayGenerationInfoParams, m as GatewayModelFallback, n as GatewayProviderSettings, p as DecisionFallbackCondition, r as GatewayRealtimeFactory, t as GatewayProvider, u as createGateway, v as GatewayKnownLiveModelId, w as GatewayImageModelId, x as GatewayTranscriptionModelId, y as GatewayRealtimeModelId } from "./gateway-provider-7be5a49d.js";
import { r as gatewayModelCapabilities } from "./gateway-model-catalog-1b7c3558.js";
import { GATEWAY_AUTH_SUBPROTOCOL_PREFIX, GATEWAY_REALTIME_SUBPROTOCOL, GATEWAY_SPEECH_SUBPROTOCOL, GATEWAY_TEAM_SUBPROTOCOL_PREFIX, GATEWAY_TRANSCRIPTION_SUBPROTOCOL, getGatewayRealtimeAuthToken, getGatewayRealtimeProtocols, getGatewayRealtimeTeamIdOrSlug, getGatewaySpeechProtocols, getGatewayTranscriptionProtocols } from "./gateway-realtime-auth.js";
import { JSONValue, TypeValidationError } from "@ai-sdk/provider";
import { GatewayBatchWebhookEvent, GatewayVideoWebhookEvent, GatewayWebhookError, GatewayWebhookEvent, VerifyGatewayWebhookOptions, verifyGatewayWebhook } from "./gateway-webhook.js";
import { InferSchema } from "@ai-sdk/provider-utils";
/**
 * Metadata for an asynchronous AI Gateway job.
 */
type GatewayAsyncJobMetadata = {
  readonly jobId: string;
  readonly status: string;
  /**
   * Secret for verifying customer webhook deliveries. This is sensitive,
   * start-response-only metadata and must not be logged or forwarded.
   */
  readonly webhookSigningSecret?: string;
  readonly [key: string]: JSONValue | undefined;
};
/**
 * Shape of the inner `providerMetadata.gateway` object returned by AI Gateway
 * operations.
 *
 * Additional fields may be added without a package update.
 */
type GatewayProviderMetadata = {
  readonly asyncJob?: GatewayAsyncJobMetadata;
  readonly [key: string]: JSONValue | undefined;
};
declare const symbol$11: unique symbol;
export declare abstract class GatewayError extends Error {
  private readonly [symbol$11];
  abstract readonly name: string;
  abstract readonly type: string;
  readonly statusCode: number;
  readonly cause?: unknown;
  readonly generationId?: string;
  readonly isRetryable: boolean;
  constructor({ message, statusCode, cause, generationId, isRetryable }: {
    message: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
    isRetryable?: boolean;
  });
  /**
   * Checks if the given error is a Gateway Error.
   * @param {unknown} error - The error to check.
   * @returns {boolean} True if the error is a Gateway Error, false otherwise.
   */
  static isInstance(error: unknown): error is GatewayError;
  static hasMarker(error: unknown): error is GatewayError;
}
declare const gatewayErrorResponseSchema: import("@ai-sdk/provider-utils").LazySchema<{
  error: {
    message: string;
    type?: string | null | undefined;
    param?: unknown;
    code?: string | number | null | undefined;
  };
  generationId?: string | null | undefined;
}>;
type GatewayErrorResponse = InferSchema<typeof gatewayErrorResponseSchema>;
declare const symbol$10: unique symbol;
/**
 * Access policy denied - an AI Gateway access policy that applies to the
 * request does not allow the requested model or provider.
 */
export declare class GatewayAccessPolicyDeniedError extends GatewayError {
  private readonly [symbol$10];
  readonly name = "GatewayAccessPolicyDeniedError";
  readonly type = "access_policy_denied";
  /**
   * IDs of the access policies that denied the request, when the gateway
   * includes them.
   */
  readonly policyIds?: string[];
  /**
   * Models the access policies removed, when the gateway includes them.
   */
  readonly removedModels?: string[];
  /**
   * Providers the access policies removed, when the gateway includes them.
   */
  readonly removedProviders?: string[];
  constructor({ message, statusCode, cause, generationId, policyIds, removedModels, removedProviders }?: {
    message?: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
    policyIds?: string[];
    removedModels?: string[];
    removedProviders?: string[];
  });
  static isInstance(error: unknown): error is GatewayAccessPolicyDeniedError;
}
declare const symbol$9: unique symbol;
/**
 * Authentication failed - invalid API key or OIDC token
 */
export declare class GatewayAuthenticationError extends GatewayError {
  private readonly [symbol$9];
  readonly name = "GatewayAuthenticationError";
  readonly type = "authentication_error";
  constructor({ message, statusCode, cause, generationId }?: {
    message?: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
  });
  static isInstance(error: unknown): error is GatewayAuthenticationError;
  /**
   * Creates a contextual error message when authentication fails
   */
  static createContextualError({ apiKeyProvided, oidcTokenProvided, statusCode, cause, generationId }: {
    apiKeyProvided: boolean;
    oidcTokenProvided: boolean;
    message?: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
  }): GatewayAuthenticationError;
}
declare const symbol$8: unique symbol;
/**
 * The request could not be fulfilled because a dependency it relied on was not
 * available on the credentials or provider used to serve it (HTTP 424). Not
 * retryable — the caller must change the request.
 */
export declare class GatewayFailedDependencyError extends GatewayError {
  private readonly [symbol$8];
  readonly name = "GatewayFailedDependencyError";
  readonly type = "failed_dependency";
  constructor({ message, statusCode, cause, generationId }?: {
    message?: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
  });
  static isInstance(error: unknown): error is GatewayFailedDependencyError;
}
declare const symbol$7: unique symbol;
/**
 * Forbidden - the request was rejected by policy (e.g. a routing rule),
 * not an authentication failure.
 */
export declare class GatewayForbiddenError extends GatewayError {
  private readonly [symbol$7];
  readonly name = "GatewayForbiddenError";
  readonly type = "forbidden";
  readonly ruleId?: string;
  constructor({ message, statusCode, cause, generationId, ruleId }?: {
    message?: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
    ruleId?: string;
  });
  static isInstance(error: unknown): error is GatewayForbiddenError;
}
declare const symbol$6: unique symbol;
/**
 * Internal server error from the Gateway
 */
export declare class GatewayInternalServerError extends GatewayError {
  private readonly [symbol$6];
  readonly name = "GatewayInternalServerError";
  readonly type = "internal_server_error";
  constructor({ message, statusCode, cause, generationId }?: {
    message?: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
  });
  static isInstance(error: unknown): error is GatewayInternalServerError;
}
declare const symbol$5: unique symbol;
/**
 * Invalid request - missing headers, malformed data, etc.
 */
export declare class GatewayInvalidRequestError extends GatewayError {
  private readonly [symbol$5];
  readonly name = "GatewayInvalidRequestError";
  readonly type = "invalid_request_error";
  constructor({ message, statusCode, cause, generationId }?: {
    message?: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
  });
  static isInstance(error: unknown): error is GatewayInvalidRequestError;
}
declare const symbol$4: unique symbol;
/**
 * Model not found or not available
 */
export declare class GatewayModelNotFoundError extends GatewayError {
  private readonly [symbol$4];
  readonly name = "GatewayModelNotFoundError";
  readonly type = "model_not_found";
  readonly modelId?: string;
  constructor({ message, statusCode, modelId, cause, generationId }?: {
    message?: string;
    statusCode?: number;
    modelId?: string;
    cause?: unknown;
    generationId?: string;
  });
  static isInstance(error: unknown): error is GatewayModelNotFoundError;
}
declare const symbol$3: unique symbol;
/**
 * Not found - the requested Gateway resource does not exist or is not
 * visible to the caller (e.g. an unknown async batch/video job id).
 * Distinct from `GatewayModelNotFoundError`, which is model-specific.
 */
export declare class GatewayNotFoundError extends GatewayError {
  private readonly [symbol$3];
  readonly name = "GatewayNotFoundError";
  readonly type = "not_found";
  constructor({ message, statusCode, cause, generationId }?: {
    message?: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
  });
  static isInstance(error: unknown): error is GatewayNotFoundError;
}
declare const symbol$2: unique symbol;
/**
 * Rate limit exceeded.
 */
export declare class GatewayRateLimitError extends GatewayError {
  private readonly [symbol$2];
  readonly name = "GatewayRateLimitError";
  readonly type = "rate_limit_exceeded";
  constructor({ message, statusCode, cause, generationId }?: {
    message?: string;
    statusCode?: number;
    cause?: unknown;
    generationId?: string;
  });
  static isInstance(error: unknown): error is GatewayRateLimitError;
}
declare const symbol$1: unique symbol;
/**
 * Gateway response parsing error
 */
export declare class GatewayResponseError extends GatewayError {
  private readonly [symbol$1];
  readonly name = "GatewayResponseError";
  readonly type = "response_error";
  readonly response?: unknown;
  readonly validationError?: TypeValidationError;
  constructor({ message, statusCode, response, validationError, cause, generationId, isRetryable }?: {
    message?: string;
    statusCode?: number;
    response?: unknown;
    validationError?: TypeValidationError;
    cause?: unknown;
    generationId?: string;
    isRetryable?: boolean;
  });
  static isInstance(error: unknown): error is GatewayResponseError;
}
declare const symbol: unique symbol;
/**
 * Webhook verification failed - missing or invalid signature, stale timestamp,
 * oversized body, or malformed webhook payload.
 */
export declare class GatewayWebhookVerificationError extends GatewayError {
  private readonly [symbol];
  readonly name = "GatewayWebhookVerificationError";
  readonly type = "webhook_verification_error";
  constructor({ message, statusCode, cause }?: {
    message?: string;
    statusCode?: number;
    cause?: unknown;
  });
  static isInstance(error: unknown): error is GatewayWebhookVerificationError;
}
export declare const VERSION: string;
/** @deprecated Use `GatewayDecisionModelId` instead. */
export type GatewayEvaluationModelId = GatewayDecisionModelId;
/** @deprecated Use `DecisionFallbackCondition` instead. */
export type EvaluationFallbackCondition<QUESTION_ID extends string = string> = DecisionFallbackCondition<QUESTION_ID>;
export { type DecisionFallbackCondition, GATEWAY_AUTH_SUBPROTOCOL_PREFIX, GATEWAY_REALTIME_SUBPROTOCOL, GATEWAY_SPEECH_SUBPROTOCOL, GATEWAY_TEAM_SUBPROTOCOL_PREFIX, GATEWAY_TRANSCRIPTION_SUBPROTOCOL, type GatewayAsyncJobMetadata, type GatewayBatchWebhookEvent, type GatewayCreditsResponse, type GatewayDecisionModelId, type GatewayEmbeddingModelId, type GatewayErrorResponse, type GatewayExtractionModelId, type GatewayGenerationInfo, type GatewayGenerationInfoParams, type GatewayImageModelId, type GatewayKnownLiveModelId, type GatewayLanguageModelEntry, type GatewayLanguageModelEntry as GatewayModelEntry, type GatewayProviderOptions as GatewayLanguageModelOptions, type GatewayProviderOptions, type GatewayLanguageModelSpecification, type GatewayModelFallback, type GatewayModelId, type GatewayProvider, type GatewayProviderMetadata, type GatewayProviderSettings, type GatewayRealtimeFactory, type GatewayRealtimeModelId, type GatewayRealtimeOptions, type GatewayRerankingModelId, type GatewaySpeechModelId, type GatewaySpendReportParams, type GatewaySpendReportResponse, type GatewaySpendReportRow, type GatewayTranscriptionModelId, type GatewayVideoModelId, type GatewayVideoWebhookEvent, type GatewayWebhookError, type GatewayWebhookEvent, type VerifyGatewayWebhookOptions, createGateway, createGateway as createGatewayProvider, gateway, gatewayModelCapabilities, getGatewayRealtimeAuthToken, getGatewayRealtimeProtocols, getGatewayRealtimeTeamIdOrSlug, getGatewaySpeechProtocols, getGatewayTranscriptionProtocols, verifyGatewayWebhook };
//# sourceMappingURL=index.d.ts.map