import { InvalidArgumentError } from "@ai-sdk/provider";
import { safeParseJSON } from "@ai-sdk/provider-utils";
import { t as GatewayError } from "./gateway-error-f6798891.js";
// src/errors/gateway-webhook-verification-error.ts
const name = "GatewayWebhookVerificationError";
const symbol = Symbol.for(`vercel.ai.gateway.error.${name}`);
/**
* Webhook verification failed - missing or invalid signature, stale timestamp,
* oversized body, or malformed webhook payload.
*/
var GatewayWebhookVerificationError = class extends GatewayError {
	constructor({ message = "Webhook verification failed", statusCode = 401, cause } = {}) {
		super({
			message,
			statusCode,
			cause,
			isRetryable: false
		});
		this[symbol] = true;
		this.name = name;
		this.type = "webhook_verification_error";
	}
	static isInstance(error) {
		return GatewayError.hasMarker(error) && symbol in error;
	}
};
// src/gateway-webhook.ts
const SIGNATURE_HEADER_NAME = "x-ai-gateway-signature";
const DEFAULT_MAX_AGE_SECONDS = 300;
const DEFAULT_MAX_BODY_BYTES = 65536;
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
async function verifyGatewayWebhook({ request, secret, maxAgeSeconds = DEFAULT_MAX_AGE_SECONDS, maxBodyBytes = DEFAULT_MAX_BODY_BYTES }) {
	if (typeof maxAgeSeconds !== "number" || Number.isNaN(maxAgeSeconds) || maxAgeSeconds < 0) throw new InvalidArgumentError({
		argument: "maxAgeSeconds",
		message: "maxAgeSeconds must be a non-negative number."
	});
	if (typeof maxBodyBytes !== "number" || !Number.isFinite(maxBodyBytes) || maxBodyBytes <= 0) throw new InvalidArgumentError({
		argument: "maxBodyBytes",
		message: "maxBodyBytes must be a positive finite number."
	});
	if (typeof secret !== "string" || secret.length === 0) throw new GatewayWebhookVerificationError({
		message: "Webhook signing secret must be a non-empty string.",
		statusCode: 401
	});
	const signatureHeader = request.headers.get(SIGNATURE_HEADER_NAME);
	if (signatureHeader == null || signatureHeader.trim().length === 0) throw new GatewayWebhookVerificationError({
		message: `Missing ${SIGNATURE_HEADER_NAME} header.`,
		statusCode: 401
	});
	const { timestampRaw, timestamp, digests } = parseSignatureHeader(signatureHeader);
	const declaredLength = request.headers.get("content-length");
	if (declaredLength != null) {
		const trimmedLength = declaredLength.trim();
		if (/^\d+$/.test(trimmedLength) && Number(trimmedLength) > maxBodyBytes) throw new GatewayWebhookVerificationError({
			message: `Webhook request body exceeds maximum size of ${maxBodyBytes} bytes.`,
			statusCode: 413
		});
	}
	const rawBodyBytes = await readBodyBytesWithLimit(request, maxBodyBytes);
	if (!await verifyHmacSignature({
		secret,
		timestampRaw,
		rawBodyBytes,
		digests
	})) throw new GatewayWebhookVerificationError({
		message: "Invalid webhook signature.",
		statusCode: 401
	});
	if (Math.abs(Date.now() / 1e3 - timestamp) > maxAgeSeconds) throw new GatewayWebhookVerificationError({
		message: "Webhook signature timestamp is outside the allowed tolerance.",
		statusCode: 401
	});
	let rawBodyText;
	try {
		rawBodyText = new TextDecoder("utf-8", { fatal: true }).decode(rawBodyBytes);
	} catch (error) {
		throw new GatewayWebhookVerificationError({
			message: "Webhook request body is not valid UTF-8.",
			statusCode: 400,
			cause: error
		});
	}
	const parsed = await safeParseJSON({ text: rawBodyText });
	if (!parsed.success) throw new GatewayWebhookVerificationError({
		message: "Webhook request body is not valid JSON.",
		statusCode: 400,
		cause: parsed.error
	});
	return parsed.value;
}
function parseSignatureHeader(header) {
	let timestampRaw;
	let timestamp;
	const digests = [];
	for (const part of header.split(",")) {
		const trimmed = part.trim();
		const eqIndex = trimmed.indexOf("=");
		if (eqIndex <= 0) throw new GatewayWebhookVerificationError({
			message: `Invalid ${SIGNATURE_HEADER_NAME} header format.`,
			statusCode: 401
		});
		const key = trimmed.slice(0, eqIndex).trim();
		const value = trimmed.slice(eqIndex + 1).trim();
		if (key === "t") {
			if (timestampRaw !== void 0 || !/^\d+$/.test(value)) throw new GatewayWebhookVerificationError({
				message: `Invalid ${SIGNATURE_HEADER_NAME} header format.`,
				statusCode: 401
			});
			const parsed = Number(value);
			if (!Number.isSafeInteger(parsed)) throw new GatewayWebhookVerificationError({
				message: `Invalid ${SIGNATURE_HEADER_NAME} header format.`,
				statusCode: 401
			});
			timestampRaw = value;
			timestamp = parsed;
		} else if (key === "v1") {
			if (/^[0-9a-fA-F]{64}$/.test(value)) digests.push(decodeHex(value));
		}
	}
	if (timestampRaw === void 0 || timestamp === void 0 || digests.length === 0) throw new GatewayWebhookVerificationError({
		message: `Invalid ${SIGNATURE_HEADER_NAME} header format.`,
		statusCode: 401
	});
	return {
		timestampRaw,
		timestamp,
		digests
	};
}
function decodeHex(hex) {
	const bytes = new Uint8Array(hex.length / 2);
	for (let i = 0; i < bytes.length; i++) bytes[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
	return bytes;
}
async function readBodyBytesWithLimit(request, maxBytes) {
	if (request.bodyUsed) throw new GatewayWebhookVerificationError({
		message: "Webhook request body has already been read.",
		statusCode: 400
	});
	if (request.body == null) return /* @__PURE__ */ new Uint8Array(0);
	const reader = request.body.getReader();
	const chunks = [];
	let totalBytes = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			totalBytes += value.byteLength;
			if (totalBytes > maxBytes) {
				reader.cancel().catch(() => {});
				throw new GatewayWebhookVerificationError({
					message: `Webhook request body exceeds maximum size of ${maxBytes} bytes.`,
					statusCode: 413
				});
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}
	const result = new Uint8Array(totalBytes);
	let offset = 0;
	for (const chunk of chunks) {
		result.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return result;
}
async function verifyHmacSignature({ secret, timestampRaw, rawBodyBytes, digests }) {
	if (typeof crypto === "undefined" || typeof crypto.subtle?.importKey !== "function" || typeof crypto.subtle?.verify !== "function") throw new GatewayWebhookVerificationError({
		message: "Web Crypto API is required to verify AI Gateway webhook signatures.",
		statusCode: 500
	});
	const encoder = new TextEncoder();
	const secretBytes = new Uint8Array(encoder.encode(secret));
	const key = await crypto.subtle.importKey("raw", secretBytes, {
		name: "HMAC",
		hash: "SHA-256"
	}, false, ["verify"]);
	const prefix = encoder.encode(`${timestampRaw}.`);
	const message = new Uint8Array(prefix.length + rawBodyBytes.length);
	message.set(prefix, 0);
	message.set(rawBodyBytes, prefix.length);
	for (const digest of digests) if (await crypto.subtle.verify("HMAC", key, digest, message)) return true;
	return false;
}
export { GatewayWebhookVerificationError as n, verifyGatewayWebhook as t };

//# sourceMappingURL=gateway-webhook-d909954f.js.map