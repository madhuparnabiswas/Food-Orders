/**
 * Shared WebSocket subprotocol contract for AI Gateway realtime, streaming
 * transcription, and streaming speech auth.
 *
 * The browser `WebSocket` API cannot set request headers, so the Gateway auth
 * (bearer) token is carried through the `Sec-WebSocket-Protocol` handshake
 * instead of an `Authorization` header — the same workaround OpenAI uses for
 * `openai-insecure-api-key.<token>`.
 *
 * This module is the single source of truth for that contract so the client and
 * the Gateway server can't drift: the client encodes values with
 * `getGatewayRealtimeProtocols` / `getGatewayTranscriptionProtocols` /
 * `getGatewaySpeechProtocols`, and the
 * Gateway server decodes them with `getGatewayRealtimeAuthToken` /
 * `getGatewayRealtimeTeamIdOrSlug`.
 *
 * WebSocket subprotocol values must fit the RFC token grammar. The auth token is
 * sent as-is, so callers must use tokens that are valid subprotocol tokens; the
 * optional team scope is base64url-encoded by this module. Keep the complete
 * `Sec-WebSocket-Protocol` header compact (target under an 8 KiB safe header
 * budget) because intermediaries may reject large upgrade headers.
 */
/**
 * Marker subprotocol offered on every realtime handshake so the Gateway can
 * echo a negotiated subprotocol on the 101 response (some clients require the
 * server to select one of the offered subprotocols).
 */
export declare const GATEWAY_REALTIME_SUBPROTOCOL = "ai-gateway-realtime.v1";
/**
 * Marker subprotocol for streaming transcription handshakes (same negotiation
 * purpose as `GATEWAY_REALTIME_SUBPROTOCOL`).
 */
export declare const GATEWAY_TRANSCRIPTION_SUBPROTOCOL = "ai-gateway-transcription.v1";
/**
 * Marker subprotocol for streaming speech handshakes (same negotiation
 * purpose as `GATEWAY_REALTIME_SUBPROTOCOL`).
 */
export declare const GATEWAY_SPEECH_SUBPROTOCOL = "ai-gateway-speech.v1";
/** Subprotocol prefix that carries the Gateway auth (bearer) token. */
export declare const GATEWAY_AUTH_SUBPROTOCOL_PREFIX = "ai-gateway-auth.";
/** Subprotocol prefix that carries optional Vercel team scoping. */
export declare const GATEWAY_TEAM_SUBPROTOCOL_PREFIX = "ai-gateway-team.";
/**
 * Client-side: build the WebSocket subprotocols that carry `token` to the
 * Gateway. Pass the result as the second argument to `new WebSocket(url, ...)`.
 */
export declare function getGatewayRealtimeProtocols(token: string, options?: {
  teamIdOrSlug?: string;
}): string[];
/**
 * Client-side: `getGatewayRealtimeProtocols`, but with the streaming
 * transcription marker subprotocol.
 */
export declare function getGatewayTranscriptionProtocols(token: string, options?: {
  teamIdOrSlug?: string;
}): string[];
/**
 * Client-side: `getGatewayRealtimeProtocols`, but with the streaming speech
 * marker subprotocol.
 */
export declare function getGatewaySpeechProtocols(token: string, options?: {
  teamIdOrSlug?: string;
}): string[];
/**
 * Server-side: extract the Gateway auth (bearer) token from a
 * `Sec-WebSocket-Protocol` header value, or `undefined` when it is absent or
 * empty. The Gateway upgrade handler turns this into an
 * `Authorization: Bearer <token>` before its normal auth path.
 *
 * Accepts the raw header value (subprotocols are comma-separated and may carry
 * surrounding whitespace).
 */
export declare function getGatewayRealtimeAuthToken(secWebSocketProtocol: string | null | undefined): string | undefined;
/**
 * Server-side: extract the optional Vercel team ID or slug from the
 * `Sec-WebSocket-Protocol` header value. Team scoping is base64url-encoded so
 * arbitrary team slugs stay within the WebSocket subprotocol token grammar.
 */
export declare function getGatewayRealtimeTeamIdOrSlug(secWebSocketProtocol: string | null | undefined): string | undefined;
//# sourceMappingURL=gateway-realtime-auth.d.ts.map