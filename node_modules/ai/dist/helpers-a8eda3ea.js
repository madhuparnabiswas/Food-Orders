import { DEFAULT_MAX_DOWNLOAD_SIZE, DownloadError, DownloadError as DownloadError$1, EXPERIMENTAL_EMBEDDING_MODEL_MAX_INPUT_BYTES_PER_CALL, EXPERIMENTAL_EMBEDDING_MODEL_PROVIDER_OPTIONS_TRANSFORMER, asArray, cancelResponseBody, convertUint8ArrayToBase64, delay, fetchUntrustedUrl, filterNullable, getRuntimeEnvironmentUserAgent, isAbortError, isRecord, readResponseWithSizeLimit, safeParseJSON, safeValidateTypes, withUserAgentSuffix } from "@ai-sdk/provider-utils";
import { AISDKError, AISDKError as AISDKError$1, APICallError, EmptyResponseBodyError, Experimental_DecisionRefusalError, Experimental_DecisionUnsupportedQuestionTypeError, Experimental_DecisionUnsupportedQuestionTypeError as Experimental_DecisionUnsupportedQuestionTypeError$1, Experimental_ExtractionRefusalError, Experimental_ExtractionUnsupportedFieldTypeError, InvalidPromptError, InvalidResponseDataError, JSONParseError, LoadAPIKeyError, LoadSettingError, NoContentGeneratedError, NoSuchModelError, NoSuchProviderReferenceError, TooManyEmbeddingValuesForCallError, TypeValidationError, UnsupportedFunctionalityError, UnsupportedFunctionalityError as UnsupportedFunctionalityError$1, getErrorMessage as getErrorMessage$1 } from "@ai-sdk/provider";
// src/error/invalid-argument-error.ts
const name$19 = "AI_InvalidArgumentError";
const marker$19 = `vercel.ai.error.${name$19}`;
const symbol$19 = Symbol.for(marker$19);
var InvalidArgumentError = class extends AISDKError$1 {
	constructor({ parameter, value, message }) {
		super({
			name: name$19,
			message: `Invalid argument for parameter ${parameter}: ${message}`
		});
		this[symbol$19] = true;
		this.parameter = parameter;
		this.value = value;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$19);
	}
};
// src/error/invalid-stream-part-error.ts
const name$18 = "AI_InvalidStreamPartError";
const marker$18 = `vercel.ai.error.${name$18}`;
const symbol$18 = Symbol.for(marker$18);
var InvalidStreamPartError = class extends AISDKError$1 {
	constructor({ chunk, message }) {
		super({
			name: name$18,
			message
		});
		this[symbol$18] = true;
		this.chunk = chunk;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$18);
	}
};
// src/error/invalid-tool-approval-error.ts
const name$17 = "AI_InvalidToolApprovalError";
const marker$17 = `vercel.ai.error.${name$17}`;
const symbol$17 = Symbol.for(marker$17);
var InvalidToolApprovalError = class extends AISDKError$1 {
	constructor({ approvalId }) {
		super({
			name: name$17,
			message: `Tool approval response references unknown approvalId: "${approvalId}". No matching tool-approval-request found in message history.`
		});
		this[symbol$17] = true;
		this.approvalId = approvalId;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$17);
	}
};
// src/error/invalid-tool-approval-signature-error.ts
const name$16 = "AI_InvalidToolApprovalSignatureError";
const marker$16 = `vercel.ai.error.${name$16}`;
const symbol$16 = Symbol.for(marker$16);
var InvalidToolApprovalSignatureError = class extends AISDKError$1 {
	constructor({ approvalId, toolCallId, reason }) {
		super({
			name: name$16,
			message: `Tool approval signature verification failed for approval "${approvalId}" (tool call "${toolCallId}"): ${reason}`
		});
		this[symbol$16] = true;
		this.approvalId = approvalId;
		this.toolCallId = toolCallId;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$16);
	}
};
// src/error/invalid-tool-input-error.ts
const name$15 = "AI_InvalidToolInputError";
const marker$15 = `vercel.ai.error.${name$15}`;
const symbol$15 = Symbol.for(marker$15);
var InvalidToolInputError = class extends AISDKError$1 {
	constructor({ toolInput, toolName, cause, message = `Invalid input for tool ${toolName}: ${getErrorMessage$1(cause)}` }) {
		super({
			name: name$15,
			message,
			cause
		});
		this[symbol$15] = true;
		this.toolInput = toolInput;
		this.toolName = toolName;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$15);
	}
};
// src/error/tool-call-not-found-for-approval-error.ts
const name$14 = "AI_ToolCallNotFoundForApprovalError";
const marker$14 = `vercel.ai.error.${name$14}`;
const symbol$14 = Symbol.for(marker$14);
var ToolCallNotFoundForApprovalError = class extends AISDKError$1 {
	constructor({ toolCallId, approvalId }) {
		super({
			name: name$14,
			message: `Tool call "${toolCallId}" not found for approval request "${approvalId}".`
		});
		this[symbol$14] = true;
		this.toolCallId = toolCallId;
		this.approvalId = approvalId;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$14);
	}
};
// src/error/missing-tool-result-error.ts
const name$13 = "AI_MissingToolResultsError";
const marker$13 = `vercel.ai.error.${name$13}`;
const symbol$13 = Symbol.for(marker$13);
var MissingToolResultsError = class extends AISDKError$1 {
	constructor({ toolCallIds }) {
		super({
			name: name$13,
			message: `Tool result${toolCallIds.length > 1 ? "s are" : " is"} missing for tool call${toolCallIds.length > 1 ? "s" : ""} ${toolCallIds.join(", ")}.`
		});
		this[symbol$13] = true;
		this.toolCallIds = toolCallIds;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$13);
	}
};
// src/error/no-image-generated-error.ts
const name$12 = "AI_NoImageGeneratedError";
const marker$12 = `vercel.ai.error.${name$12}`;
const symbol$12 = Symbol.for(marker$12);
/**
* Thrown when no image could be generated. This can have multiple causes:
*
* - The model failed to generate a response.
* - The model generated a response that could not be parsed.
*/
var NoImageGeneratedError = class extends AISDKError$1 {
	constructor({ message = "No image generated.", cause, calls, responses }) {
		super({
			name: name$12,
			message,
			cause
		});
		this[symbol$12] = true;
		this.calls = calls;
		this.responses = responses;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$12);
	}
};
// src/error/no-object-generated-error.ts
const name$11 = "AI_NoObjectGeneratedError";
const marker$11 = `vercel.ai.error.${name$11}`;
const symbol$11 = Symbol.for(marker$11);
/**
* Thrown when no object could be generated. This can have several causes:
*
* - The model failed to generate a response.
* - The model generated a response that could not be parsed.
* - The model generated a response that could not be validated against the schema.
*
* The error contains the following properties:
*
* - `text`: The text that was generated by the model. This can be the raw text or the tool call text, depending on the model.
*/
var NoObjectGeneratedError = class extends AISDKError$1 {
	constructor({ message = "No object generated.", cause, text, response, usage, finishReason }) {
		super({
			name: name$11,
			message,
			cause
		});
		this[symbol$11] = true;
		this.text = text;
		this.response = response;
		this.usage = usage;
		this.finishReason = finishReason;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$11);
	}
};
// src/error/no-output-generated-error.ts
const name$10 = "AI_NoOutputGeneratedError";
const marker$10 = `vercel.ai.error.${name$10}`;
const symbol$10 = Symbol.for(marker$10);
/**
* Thrown when no LLM output was generated, e.g. because of errors.
*/
var NoOutputGeneratedError = class extends AISDKError$1 {
	constructor({ message = "No output generated.", cause } = {}) {
		super({
			name: name$10,
			message,
			cause
		});
		this[symbol$10] = true;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$10);
	}
};
// src/error/no-speech-generated-error.ts
const name$9 = "AI_NoSpeechGeneratedError";
const marker$9 = `vercel.ai.error.${name$9}`;
const symbol$9 = Symbol.for(marker$9);
/**
* Error that is thrown when no speech audio was generated.
*/
var NoSpeechGeneratedError = class extends AISDKError$1 {
	constructor(options) {
		super({
			name: name$9,
			message: "No speech audio generated.",
			...options.cause !== void 0 && { cause: options.cause }
		});
		this[symbol$9] = true;
		this.responses = options.responses;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$9);
	}
};
// src/error/no-transcript-generated-error.ts
const name$8 = "AI_NoTranscriptGeneratedError";
const marker$8 = `vercel.ai.error.${name$8}`;
const symbol$8 = Symbol.for(marker$8);
/**
* Error that is thrown when no transcript was generated.
*/
var NoTranscriptGeneratedError = class extends AISDKError$1 {
	constructor({ cause, responses }) {
		super({
			name: name$8,
			message: "No transcript generated.",
			cause
		});
		this[symbol$8] = true;
		this.responses = responses;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$8);
	}
};
// src/error/no-translation-generated-error.ts
const name$7 = "AI_NoTranslationGeneratedError";
const marker$7 = `vercel.ai.error.${name$7}`;
const symbol$7 = Symbol.for(marker$7);
/**
* Error that is thrown when no translation was generated.
*/
var NoTranslationGeneratedError = class extends AISDKError$1 {
	constructor({ cause, response }) {
		super({
			name: name$7,
			message: "No translation generated.",
			cause
		});
		this[symbol$7] = true;
		this.response = response;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$7);
	}
};
// src/error/no-video-generated-error.ts
const name$6 = "AI_NoVideoGeneratedError";
const marker$6 = `vercel.ai.error.${name$6}`;
const symbol$6 = Symbol.for(marker$6);
var NoVideoGeneratedError = class extends AISDKError$1 {
	constructor({ message = "No video generated.", cause, responses }) {
		super({
			name: name$6,
			message,
			cause
		});
		this[symbol$6] = true;
		this.responses = responses;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$6);
	}
	/**
	* @deprecated use `isInstance` instead
	*/
	static isNoVideoGeneratedError(error) {
		return error instanceof Error && error.name === name$6 && typeof error.responses !== "undefined" ? true : false;
	}
	/**
	* @deprecated Do not use this method. It will be removed in the next major version.
	*/
	toJSON() {
		return {
			name: this.name,
			message: this.message,
			stack: this.stack,
			cause: this.cause,
			responses: this.responses
		};
	}
};
// src/error/no-such-tool-error.ts
const name$5 = "AI_NoSuchToolError";
const marker$5 = `vercel.ai.error.${name$5}`;
const symbol$5 = Symbol.for(marker$5);
var NoSuchToolError = class extends AISDKError$1 {
	constructor({ toolName, availableTools, message = `Model tried to call unavailable tool '${toolName}'. ${availableTools === void 0 ? "No tools are available." : `Available tools: ${availableTools.join(", ")}.`}` }) {
		super({
			name: name$5,
			message
		});
		this[symbol$5] = true;
		this.toolName = toolName;
		this.availableTools = availableTools;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$5);
	}
};
// src/error/stream-provider-error.ts
const name$4 = "AI_StreamProviderError";
const marker$4 = `vercel.ai.error.${name$4}`;
const symbol$4 = Symbol.for(marker$4);
/**
* Error reported by a provider after a model response stream has started.
*/
var StreamProviderError = class extends AISDKError$1 {
	constructor({ message, type, code, statusCode, isRetryable = isRetryableStatusCode(statusCode), data, cause }) {
		super({
			name: name$4,
			message,
			cause
		});
		this[symbol$4] = true;
		this.type = type;
		this.code = code;
		this.statusCode = statusCode;
		this.isRetryable = isRetryable;
		this.data = data;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$4);
	}
};
function isRetryableStatusCode(statusCode) {
	return statusCode != null && (statusCode === 408 || statusCode === 409 || statusCode === 429 || statusCode >= 500);
}
// src/error/tool-call-repair-error.ts
const name$3 = "AI_ToolCallRepairError";
const marker$3 = `vercel.ai.error.${name$3}`;
const symbol$3 = Symbol.for(marker$3);
var ToolCallRepairError = class extends AISDKError$1 {
	constructor({ cause, originalError, message = `Error repairing tool call: ${getErrorMessage$1(cause)}` }) {
		super({
			name: name$3,
			message,
			cause
		});
		this[symbol$3] = true;
		this.originalError = originalError;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$3);
	}
};
// src/error/tool-choice-violation-error.ts
const name$2 = "AI_ToolChoiceViolationError";
const marker$2 = `vercel.ai.error.${name$2}`;
const symbol$2 = Symbol.for(marker$2);
/**
* Thrown when a model response does not satisfy an enforced tool choice.
*/
var ToolChoiceViolationError = class extends AISDKError$1 {
	constructor({ toolChoice, finishReason, provider, modelId, content, message = toolChoice.type === "none" ? "Model response contained a tool call even though tool choice was none." : toolChoice.type === "required" ? "Model response did not contain a tool call even though tool choice was required." : `Model response did not contain a call to the required tool '${toolChoice.toolName}'.` }) {
		super({
			name: name$2,
			message
		});
		this[symbol$2] = true;
		this.toolChoice = toolChoice;
		this.finishReason = finishReason;
		this.provider = provider;
		this.modelId = modelId;
		this.content = content;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$2);
	}
};
// src/error/unsupported-model-version-error.ts
/**
* Error that is thrown when a model with an unsupported version is used.
*/
var UnsupportedModelVersionError = class extends AISDKError$1 {
	constructor(options) {
		super({
			name: "AI_UnsupportedModelVersionError",
			message: `Unsupported model version ${options.version} for provider "${options.provider}" and model "${options.modelId}". AI SDK 5 only supports models that implement specification version "v2".`
		});
		this.version = options.version;
		this.provider = options.provider;
		this.modelId = options.modelId;
	}
};
// src/error/ui-message-stream-error.ts
const name$1 = "AI_UIMessageStreamError";
const marker$1 = `vercel.ai.error.${name$1}`;
const symbol$1 = Symbol.for(marker$1);
/**
* Error thrown when a UI message stream reports an error or contains invalid
* or out-of-sequence chunks.
*
* This typically occurs when:
* - An error chunk is received
* - A delta chunk is received without a corresponding start chunk
* - An end chunk is received without a corresponding start chunk
* - A tool invocation is not found for the given toolCallId
*
* @see https://ai-sdk.dev/docs/reference/ai-sdk-errors/ai-ui-message-stream-error
*/
var UIMessageStreamError = class extends AISDKError$1 {
	constructor({ chunkType, chunkId, message }) {
		super({
			name: name$1,
			message
		});
		this[symbol$1] = true;
		this.chunkType = chunkType;
		this.chunkId = chunkId;
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker$1);
	}
};
// src/util/retry-error.ts
const name = "AI_RetryError";
const marker = `vercel.ai.error.${name}`;
const symbol = Symbol.for(marker);
var RetryError = class extends AISDKError$1 {
	constructor({ message, reason, errors }) {
		super({
			name,
			message
		});
		this[symbol] = true;
		this.reason = reason;
		this.errors = errors;
		this.lastError = errors[errors.length - 1];
	}
	static isInstance(error) {
		return AISDKError$1.hasMarker(error, marker);
	}
};
// src/error/index.ts
/** @deprecated Use `Experimental_DecisionUnsupportedQuestionTypeError` instead. */
const Experimental_EvaluationUnsupportedQuestionTypeError = Experimental_DecisionUnsupportedQuestionTypeError$1;
// src/util/notify.ts
/**
* Notifies all provided callbacks with the given event in parallel.
* Errors in callbacks do not break the generation flow.
*/
async function notify(options) {
	await Promise.all(asArray(options.callbacks).map(async (callback) => {
		try {
			await callback?.(options.event);
		} catch {}
	}));
}
// src/logger/deprecations.ts
const deprecationCodes = /* @__PURE__ */ new Map([
	["generateObject", "AISDK_DEP_GENERATE_OBJECT"],
	["streamObject", "AISDK_DEP_STREAM_OBJECT"],
	["experimental_generateSpeech", "AISDK_DEP_EXPERIMENTAL_GENERATE_SPEECH"],
	["experimental_transcribe", "AISDK_DEP_EXPERIMENTAL_TRANSCRIBE"],
	["experimental_streamTranscribe", "AISDK_DEP_EXPERIMENTAL_STREAM_TRANSCRIBE"],
	["experimental_streamTranslate", "AISDK_DEP_EXPERIMENTAL_STREAM_TRANSLATE"],
	["\"image\" content part", "AISDK_DEP_IMAGE_CONTENT_PART"],
	["\"tool-result\" content of type \"file-data\"", "AISDK_DEP_TOOL_RESULT_FILE_DATA"],
	["\"tool-result\" content of type \"file-url\"", "AISDK_DEP_TOOL_RESULT_FILE_URL"],
	["\"tool-result\" content of type \"file-id\"", "AISDK_DEP_TOOL_RESULT_FILE_ID"],
	["\"tool-result\" content of type \"file-reference\"", "AISDK_DEP_TOOL_RESULT_FILE_REFERENCE"],
	["\"tool-result\" content of type \"image-data\"", "AISDK_DEP_TOOL_RESULT_IMAGE_DATA"],
	["\"tool-result\" content of type \"image-url\"", "AISDK_DEP_TOOL_RESULT_IMAGE_URL"],
	["\"tool-result\" content of type \"image-file-id\"", "AISDK_DEP_TOOL_RESULT_IMAGE_FILE_ID"],
	["\"tool-result\" content of type \"image-file-reference\"", "AISDK_DEP_TOOL_RESULT_IMAGE_FILE_REFERENCE"],
	["rawInput in output-error UI message parts", "AISDK_DEP_UI_MESSAGE_RAW_INPUT"]
]);
/**
* Escape punctuation and UTF-16 code units without losing case or collapsing
* distinct settings. Underscores are escaped too, so `__` separates code parts.
*/
function encodeCodePart(value) {
	return value.replace(/[^a-zA-Z0-9]/g, (character) => `_${character.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`);
}
function getDeprecationCode({ setting, provider }) {
	if (provider == null) return deprecationCodes.get(setting) ?? `AISDK_DEP_SETTING_${encodeCodePart(setting)}`;
	return `AISDK_DEP_PROVIDER_${encodeCodePart(provider)}__${encodeCodePart(setting)}`;
}
// src/logger/log-warnings.ts
/**
* Formats a warning object into a human-readable string with clear AI SDK branding.
*
* @param options - The options for formatting the warning.
* @param options.warning - The warning to format.
* @param options.provider - The provider id used for the call, if scoped to a specific provider.
* @param options.model - The model id used for the call, if scoped to a specific provider.
* @returns A formatted warning message string.
*/
function formatWarning({ warning, provider, model }) {
	const prefix = `AI SDK Warning${provider != null && model != null ? ` (${provider} / ${model})` : ""}:`;
	switch (warning.type) {
		case "unsupported": {
			let message = `${prefix} The feature "${warning.feature}" is not supported.`;
			if (warning.details) message += ` ${warning.details}`;
			return message;
		}
		case "compatibility": {
			let message = `${prefix} The feature "${warning.feature}" is used in a compatibility mode.`;
			if (warning.details) message += ` ${warning.details}`;
			return message;
		}
		case "deprecated": return `${prefix} Deprecated: "${warning.setting}". ${warning.message}`;
		case "other": return `${prefix} ${warning.message}`;
		default: return `${prefix} ${JSON.stringify(warning, null, 2)}`;
	}
}
const FIRST_WARNING_INFO_MESSAGE = "AI SDK Warning System: To turn off warning logging, set the AI_SDK_LOG_WARNINGS global to false.";
let hasLoggedBefore = false;
const emittedDeprecationCodes = /* @__PURE__ */ new Set();
function emitWarning({ message, type, code }) {
	if (typeof process !== "undefined" && typeof process.emitWarning === "function") process.emitWarning(message, code == null ? { type } : {
		type,
		code
	});
	else console.warn(code == null ? message : `[${code}] ${message}`);
}
/**
* Logs warnings to the console or uses a custom logger if configured.
*
* The behavior can be customized via the `AI_SDK_LOG_WARNINGS` global variable:
* - If set to `false`, warnings are suppressed.
* - If set to a function, that function is called with the warnings.
* - Otherwise, warnings use `process.emitWarning` when available, falling back
*   to `console.warn`. Deprecations have stable codes and are emitted once per
*   code by the default logger. Custom loggers receive every warning.
*
* @param options - The options containing warnings and context.
* @param options.warnings - The warnings to log.
* @param options.provider - The provider id used for the call, if scoped to a specific provider.
* @param options.model - The model id used for the call, if scoped to a specific provider.
*/
const logWarnings = (options) => {
	if (options.warnings.length === 0) return;
	const logger = globalThis.AI_SDK_LOG_WARNINGS;
	if (logger === false) return;
	if (typeof logger === "function") {
		logger(options);
		return;
	}
	if (!hasLoggedBefore) {
		hasLoggedBefore = true;
		emitWarning({
			message: FIRST_WARNING_INFO_MESSAGE,
			type: "Warning"
		});
	}
	for (const warning of options.warnings) {
		const code = warning.type === "deprecated" ? getDeprecationCode({
			setting: warning.setting,
			provider: options.provider
		}) : void 0;
		if (code != null) {
			if (emittedDeprecationCodes.has(code)) continue;
			emittedDeprecationCodes.add(code);
		}
		emitWarning({
			message: formatWarning({
				warning,
				provider: options.provider,
				model: options.model
			}),
			type: warning.type === "deprecated" ? "DeprecationWarning" : "Warning",
			code
		});
	}
};
// src/logger/create-log-warnings.ts
function createLogWarnings(onWarning) {
	if (onWarning == null) return logWarnings;
	return (options) => {
		if (options.warnings.length > 0) notify({
			event: options,
			callbacks: onWarning
		});
	};
}
// src/util/log-v2-compatibility-warning.ts
function logV2CompatibilityWarning({ provider, modelId, onWarning }) {
	createLogWarnings(onWarning)({
		warnings: [{
			type: "compatibility",
			feature: "specificationVersion",
			details: `Using v2 specification compatibility mode. Some features may not be available.`
		}],
		provider,
		model: modelId
	});
}
// src/model/as-embedding-model-v3.ts
function asEmbeddingModelV3(model) {
	if (model.specificationVersion === "v3") return model;
	logV2CompatibilityWarning({
		provider: model.provider,
		modelId: model.modelId
	});
	return new Proxy(model, { get(target, prop) {
		if (prop === "specificationVersion") return "v3";
		return target[prop];
	} });
}
// src/model/as-embedding-model-v4.ts
function asEmbeddingModelV4(model) {
	if (model.specificationVersion === "v4") return model;
	const v3Model = model.specificationVersion === "v2" ? asEmbeddingModelV3(model) : model;
	return new Proxy(v3Model, { get(target, prop) {
		if (prop === "specificationVersion") return "v4";
		return target[prop];
	} });
}
// src/model/as-image-model-v3.ts
function asImageModelV3(model) {
	if (model.specificationVersion === "v3") return model;
	logV2CompatibilityWarning({
		provider: model.provider,
		modelId: model.modelId
	});
	return new Proxy(model, { get(target, prop) {
		if (prop === "specificationVersion") return "v3";
		return target[prop];
	} });
}
// src/model/as-image-model-v4.ts
function asImageModelV4(model) {
	if (model.specificationVersion === "v4") return model;
	const v3Model = model.specificationVersion === "v2" ? asImageModelV3(model) : model;
	return new Proxy(v3Model, { get(target, prop) {
		if (prop === "specificationVersion") return "v4";
		return target[prop];
	} });
}
// src/model/as-language-model-v3.ts
function asLanguageModelV3(model, onWarning) {
	if (model.specificationVersion === "v3") return model;
	logV2CompatibilityWarning({
		provider: model.provider,
		modelId: model.modelId,
		onWarning
	});
	return new Proxy(model, { get(target, prop) {
		switch (prop) {
			case "specificationVersion": return "v3";
			case "doGenerate": return async (...args) => {
				const result = await target.doGenerate(...args);
				return {
					...result,
					finishReason: convertV2FinishReasonToV3(result.finishReason),
					usage: convertV2UsageToV3(result.usage)
				};
			};
			case "doStream": return async (...args) => {
				const result = await target.doStream(...args);
				return {
					...result,
					stream: convertV2StreamToV3(result.stream)
				};
			};
			default: return target[prop];
		}
	} });
}
function convertV2StreamToV3(stream) {
	return stream.pipeThrough(new TransformStream({ transform(chunk, controller) {
		switch (chunk.type) {
			case "finish":
				controller.enqueue({
					...chunk,
					finishReason: convertV2FinishReasonToV3(chunk.finishReason),
					usage: convertV2UsageToV3(chunk.usage)
				});
				break;
			default: controller.enqueue(chunk);
		}
	} }));
}
function convertV2FinishReasonToV3(finishReason) {
	return {
		unified: finishReason === "unknown" ? "other" : finishReason,
		raw: void 0
	};
}
function convertV2UsageToV3(usage) {
	return {
		inputTokens: {
			total: usage.inputTokens,
			noCache: void 0,
			cacheRead: usage.cachedInputTokens,
			cacheWrite: void 0
		},
		outputTokens: {
			total: usage.outputTokens,
			text: void 0,
			reasoning: usage.reasoningTokens
		},
		raw: usage.totalTokens == null ? void 0 : { totalTokens: usage.totalTokens }
	};
}
// src/model/as-language-model-v4.ts
function asLanguageModelV4(model, onWarning) {
	if (model.specificationVersion === "v4") return model;
	const v3Model = model.specificationVersion === "v2" ? asLanguageModelV3(model, onWarning) : model;
	return new Proxy(v3Model, { get(target, prop) {
		switch (prop) {
			case "specificationVersion": return "v4";
			case "doGenerate": return async (options) => {
				const result = await target.doGenerate({
					...options,
					prompt: convertV4PromptToV3(options.prompt)
				});
				return {
					...result,
					content: result.content.map(convertV3ContentToV4)
				};
			};
			case "doStream": return async (options) => {
				const result = await target.doStream({
					...options,
					prompt: convertV4PromptToV3(options.prompt)
				});
				return {
					...result,
					stream: convertV3StreamToV4(result.stream)
				};
			};
			default: return target[prop];
		}
	} });
}
function convertV4PromptToV3(prompt) {
	return prompt.map((message) => {
		if (message.role === "system") return message;
		return {
			...message,
			content: message.content.map((part) => {
				switch (part.type) {
					case "file": return {
						...part,
						data: convertV4FileDataToV3(part.data)
					};
					case "tool-result": return {
						...part,
						output: convertV4ToolResultOutputToV3(part.output)
					};
					default: return part;
				}
			})
		};
	});
}
function convertV4FileDataToV3(data) {
	switch (data.type) {
		case "data": return data.data;
		case "url": return data.url;
		case "reference":
		case "text": return data;
	}
}
function convertV4ToolResultOutputToV3(output) {
	if (output.type !== "content") return output;
	return {
		...output,
		value: output.value.map((part) => {
			if (part.type !== "file") return part;
			switch (part.data.type) {
				case "data": return {
					type: "file-data",
					data: typeof part.data.data === "string" ? part.data.data : convertUint8ArrayToBase64(part.data.data),
					mediaType: part.mediaType,
					filename: part.filename,
					providerOptions: part.providerOptions
				};
				case "url": return {
					type: "file-url",
					url: part.data.url.toString(),
					providerOptions: part.providerOptions
				};
				case "reference": return {
					type: "file-id",
					fileId: part.data.reference,
					providerOptions: part.providerOptions
				};
				case "text": return part;
			}
		})
	};
}
function convertV3ContentToV4(content) {
	return content.type === "file" ? {
		...content,
		data: {
			type: "data",
			data: content.data
		}
	} : content;
}
function convertV3StreamToV4(stream) {
	return stream.pipeThrough(new TransformStream({ transform(chunk, controller) {
		controller.enqueue(chunk.type === "file" ? {
			...chunk,
			data: {
				type: "data",
				data: chunk.data
			}
		} : chunk);
	} }));
}
// src/model/as-reranking-model-v4.ts
function asRerankingModelV4(model) {
	if (model.specificationVersion === "v4") return model;
	return new Proxy(model, { get(target, prop) {
		if (prop === "specificationVersion") return "v4";
		return target[prop];
	} });
}
// src/model/as-speech-model-v3.ts
function asSpeechModelV3(model) {
	if (model.specificationVersion === "v3") return model;
	logV2CompatibilityWarning({
		provider: model.provider,
		modelId: model.modelId
	});
	return new Proxy(model, { get(target, prop) {
		if (prop === "specificationVersion") return "v3";
		return target[prop];
	} });
}
// src/model/as-speech-model-v4.ts
function asSpeechModelV4(model) {
	if (model.specificationVersion === "v4") return model;
	const v3Model = model.specificationVersion === "v2" ? asSpeechModelV3(model) : model;
	return new Proxy(v3Model, { get(target, prop) {
		if (prop === "specificationVersion") return "v4";
		return target[prop];
	} });
}
// src/model/as-transcription-model-v3.ts
function asTranscriptionModelV3(model) {
	if (model.specificationVersion === "v3") return model;
	logV2CompatibilityWarning({
		provider: model.provider,
		modelId: model.modelId
	});
	return new Proxy(model, { get(target, prop) {
		if (prop === "specificationVersion") return "v3";
		return target[prop];
	} });
}
// src/model/as-transcription-model-v4.ts
function asTranscriptionModelV4(model) {
	if (model.specificationVersion === "v4") return model;
	const v3Model = model.specificationVersion === "v2" ? asTranscriptionModelV3(model) : model;
	return new Proxy(v3Model, { get(target, prop) {
		if (prop === "specificationVersion") return "v4";
		if (prop === "doGenerate") return async ({ timestampGranularities, ...options }) => {
			const result = await target.doGenerate.call(model, options);
			if (!timestampGranularities?.length) return result;
			return {
				...result,
				warnings: [...result.warnings, {
					type: "unsupported",
					feature: "timestampGranularities",
					details: `Shared timestamp granularities are not supported by ${model.specificationVersion} transcription models.`
				}]
			};
		};
		return target[prop];
	} });
}
// src/model/as-video-model-v4.ts
function asVideoModelV4(model) {
	if (model.specificationVersion === "v4") return model;
	return new Proxy(model, { get(target, prop) {
		if (prop === "specificationVersion") return "v4";
		return target[prop];
	} });
}
// src/model/as-provider-v3.ts
function asProviderV3(provider) {
	if ("specificationVersion" in provider && provider.specificationVersion === "v3") return provider;
	const v2Provider = provider;
	return {
		specificationVersion: "v3",
		languageModel: (modelId) => asLanguageModelV3(v2Provider.languageModel(modelId)),
		embeddingModel: (modelId) => asEmbeddingModelV3(v2Provider.textEmbeddingModel(modelId)),
		imageModel: (modelId) => asImageModelV3(v2Provider.imageModel(modelId)),
		transcriptionModel: v2Provider.transcriptionModel ? (modelId) => asTranscriptionModelV3(v2Provider.transcriptionModel(modelId)) : void 0,
		speechModel: v2Provider.speechModel ? (modelId) => asSpeechModelV3(v2Provider.speechModel(modelId)) : void 0,
		rerankingModel: void 0
	};
}
// src/model/as-provider-v4.ts
function asProviderV4(provider) {
	if ("specificationVersion" in provider && provider.specificationVersion === "v4") return provider;
	const v3Provider = !("specificationVersion" in provider) || provider.specificationVersion !== "v3" ? asProviderV3(provider) : provider;
	return {
		specificationVersion: "v4",
		languageModel: (modelId) => asLanguageModelV4(v3Provider.languageModel(modelId)),
		embeddingModel: (modelId) => asEmbeddingModelV4(v3Provider.embeddingModel(modelId)),
		imageModel: (modelId) => asImageModelV4(v3Provider.imageModel(modelId)),
		transcriptionModel: v3Provider.transcriptionModel ? (modelId) => asTranscriptionModelV4(v3Provider.transcriptionModel(modelId)) : void 0,
		speechModel: v3Provider.speechModel ? (modelId) => asSpeechModelV4(v3Provider.speechModel(modelId)) : void 0,
		rerankingModel: v3Provider.rerankingModel ? (modelId) => asRerankingModelV4(v3Provider.rerankingModel(modelId)) : void 0
	};
}
// src/version.ts
const VERSION = "7.1.20";
// src/util/download/download.ts
/**
* Download a file from a URL.
*
* @param url - The URL to download from.
* @param maxBytes - Maximum allowed download size in bytes. Defaults to 100 MiB.
* @param abortSignal - An optional abort signal to cancel the download.
* @param fetch - An optional fetch transport.
* @returns The downloaded data and media type.
*
* @throws DownloadError if the download fails or exceeds maxBytes.
*/
const download = async ({ url, maxBytes, abortSignal, fetch }) => {
	const urlText = url.toString();
	try {
		const headers = withUserAgentSuffix({}, `ai-sdk/${VERSION}`, getRuntimeEnvironmentUserAgent());
		const response = await fetchUntrustedUrl({
			url: urlText,
			headers,
			abortSignal,
			fetch
		});
		if (!response.ok) {
			await cancelResponseBody(response);
			throw new DownloadError$1({
				url: urlText,
				statusCode: response.status,
				statusText: response.statusText
			});
		}
		return {
			data: await readResponseWithSizeLimit({
				response,
				url: urlText,
				maxBytes: maxBytes ?? DEFAULT_MAX_DOWNLOAD_SIZE
			}),
			mediaType: response.headers.get("content-type") ?? void 0
		};
	} catch (error) {
		if (DownloadError$1.isInstance(error)) throw error;
		throw new DownloadError$1({
			url: urlText,
			cause: error
		});
	}
};
// src/util/download/download-function.ts
/**
* Default download function.
* Downloads the file if it is not supported by the model.
*/
const createDefaultDownloadFunction = (downloadFn = download, abortSignal) => (requestedDownloads) => Promise.all(requestedDownloads.map(async (requestedDownload) => requestedDownload.isUrlSupportedByModel ? null : await downloadFn({
	...requestedDownload,
	abortSignal: abortSignal ?? requestedDownload.abortSignal
})));
// src/util/merge-objects.ts
/**
* Deeply merges two objects together.
* - Properties from the `overrides` object override those in the `base` object with the same key.
* - For nested objects, the merge is performed recursively (deep merge).
* - Arrays are replaced, not merged.
* - Primitive values are replaced.
* - If both `base` and `overrides` are undefined, returns undefined.
* - If one of `base` or `overrides` is undefined, returns the other.
*
* @param base The target object to merge into
* @param overrides The source object to merge from
* @returns A new object with the merged properties, or undefined if both inputs are undefined
*/
function mergeObjects(base, overrides) {
	if (base === void 0 && overrides === void 0) return;
	if (base === void 0) return overrides;
	if (overrides === void 0) return base;
	const result = { ...base };
	for (const key in overrides) {
		if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
		if (Object.prototype.hasOwnProperty.call(overrides, key)) {
			const overridesValue = overrides[key];
			if (overridesValue === void 0) continue;
			const baseValue = key in base ? base[key] : void 0;
			const isSourceObject = overridesValue !== null && typeof overridesValue === "object" && !Array.isArray(overridesValue) && !(overridesValue instanceof Date) && !(overridesValue instanceof RegExp);
			const isTargetObject = baseValue !== null && baseValue !== void 0 && typeof baseValue === "object" && !Array.isArray(baseValue) && !(baseValue instanceof Date) && !(baseValue instanceof RegExp);
			if (isSourceObject && isTargetObject) result[key] = mergeObjects(baseValue, overridesValue);
			else result[key] = overridesValue;
		}
	}
	return result;
}
// src/types/usage.ts
function asLanguageModelUsage(usage) {
	return {
		inputTokens: usage.inputTokens.total,
		inputTokenDetails: {
			noCacheTokens: usage.inputTokens.noCache,
			cacheReadTokens: usage.inputTokens.cacheRead,
			cacheWriteTokens: usage.inputTokens.cacheWrite
		},
		outputTokens: usage.outputTokens.total,
		outputTokenDetails: {
			textTokens: usage.outputTokens.text,
			reasoningTokens: usage.outputTokens.reasoning
		},
		totalTokens: addTokenCounts(usage.inputTokens.total, usage.outputTokens.total),
		raw: usage.raw
	};
}
function createNullLanguageModelUsage() {
	return {
		inputTokens: void 0,
		inputTokenDetails: {
			noCacheTokens: void 0,
			cacheReadTokens: void 0,
			cacheWriteTokens: void 0
		},
		outputTokens: void 0,
		outputTokenDetails: {
			textTokens: void 0,
			reasoningTokens: void 0
		},
		totalTokens: void 0,
		raw: void 0
	};
}
function addLanguageModelUsage(usage1, usage2) {
	const raw = isNullLanguageModelUsage(usage1) ? usage2.raw : isNullLanguageModelUsage(usage2) ? usage1.raw : void 0;
	return {
		inputTokens: addTokenCounts(usage1.inputTokens, usage2.inputTokens),
		inputTokenDetails: {
			noCacheTokens: addTokenCounts(usage1.inputTokenDetails?.noCacheTokens, usage2.inputTokenDetails?.noCacheTokens),
			cacheReadTokens: addTokenCounts(usage1.inputTokenDetails?.cacheReadTokens, usage2.inputTokenDetails?.cacheReadTokens),
			cacheWriteTokens: addTokenCounts(usage1.inputTokenDetails?.cacheWriteTokens, usage2.inputTokenDetails?.cacheWriteTokens)
		},
		outputTokens: addTokenCounts(usage1.outputTokens, usage2.outputTokens),
		outputTokenDetails: {
			textTokens: addTokenCounts(usage1.outputTokenDetails?.textTokens, usage2.outputTokenDetails?.textTokens),
			reasoningTokens: addTokenCounts(usage1.outputTokenDetails?.reasoningTokens, usage2.outputTokenDetails?.reasoningTokens)
		},
		totalTokens: addTokenCounts(usage1.totalTokens, usage2.totalTokens),
		...raw == null ? {} : { raw }
	};
}
function isNullLanguageModelUsage(usage) {
	return usage.inputTokens == null && usage.inputTokenDetails?.noCacheTokens == null && usage.inputTokenDetails?.cacheReadTokens == null && usage.inputTokenDetails?.cacheWriteTokens == null && usage.outputTokens == null && usage.outputTokenDetails?.textTokens == null && usage.outputTokenDetails?.reasoningTokens == null && usage.totalTokens == null && usage.raw == null;
}
function addTokenCounts(tokenCount1, tokenCount2) {
	return tokenCount1 == null && tokenCount2 == null ? void 0 : (tokenCount1 ?? 0) + (tokenCount2 ?? 0);
}
function addImageModelUsage(usage1, usage2) {
	return {
		inputTokens: addTokenCounts(usage1.inputTokens, usage2.inputTokens),
		outputTokens: addTokenCounts(usage1.outputTokens, usage2.outputTokens),
		totalTokens: addTokenCounts(usage1.totalTokens, usage2.totalTokens)
	};
}
// src/util/get-own.ts
/**
* Reads a property by an untrusted key, ignoring inherited prototype members.
*
* Tool sets, tool contexts, and similar lookup objects are indexed by names
* that can come from model output or client-supplied message history. Plain
* bracket access (`obj[name]`) resolves names such as `constructor`,
* `toString`, or `__proto__` to values on `Object.prototype`, which would slip
* past the `== null` / `!value` guards that treat an unknown name as "not
* present". This helper returns `undefined` unless `key` is an own property.
*/
function getOwn(obj, key) {
	return obj != null && Object.hasOwn(obj, key) ? obj[key] : void 0;
}
// src/util/merge-abort-signals.ts
/**
* Merges multiple abort sources into a single `AbortSignal`.
* The returned signal will abort when any input signal aborts or when any
* numeric timeout elapses, using the reason from the first source to abort.
*
* @param signals - Abort signals or timeout durations in milliseconds.
* `null` and `undefined` values are ignored.
* @returns An `AbortSignal` that aborts when any valid source aborts,
* or `undefined` if no valid sources are provided.
*/
function mergeAbortSignals(...signals) {
	const validSignals = filterNullable(...signals).map((signal) => typeof signal === "number" ? AbortSignal.timeout(signal) : signal);
	return validSignals.length === 0 ? void 0 : validSignals.length === 1 ? validSignals[0] : AbortSignal.any(validSignals);
}
// src/util/now.ts
function now() {
	return globalThis?.performance?.now() ?? Date.now();
}
// src/util/set-abort-timeout.ts
/**
* Schedules a timeout that aborts the given controller with a `TimeoutError`
* `DOMException`, matching the reason produced by `AbortSignal.timeout(ms)`.
*
* @param abortController - The controller to abort when the timeout elapses.
* If undefined, no timeout is scheduled.
* @param label - Human-readable label included in the error message
* (e.g. "Step", "Chunk").
* @param timeoutMs - Duration in milliseconds before the controller is aborted.
* If undefined, no timeout is scheduled.
* @returns The timeout id (suitable for passing to `clearTimeout`), or
* `undefined` if no timeout was scheduled.
*/
function setAbortTimeout({ abortController, label, timeoutMs }) {
	if (abortController == null || timeoutMs == null) return;
	return setTimeout(() => abortController.abort(new DOMException(`${label} timeout of ${timeoutMs}ms exceeded`, "TimeoutError")), timeoutMs);
}
// src/util/is-non-empty-object.ts
function isNonEmptyObject(object) {
	return object != null && Object.keys(object).length > 0;
}
// src/util/array-output-stream.ts
var ArrayOutputSnapshot = class {
	constructor(elements, previousCount, done) {
		this.elements = elements;
		this.previousCount = previousCount;
		this.done = done;
		this.length = elements.length;
	}
	get partial() {
		return this.elements.slice(0, this.length);
	}
	get textDelta() {
		const start = this.previousCount ?? 0;
		return (this.previousCount == null ? "[" : start > 0 ? "," : "") + this.elements.slice(start, this.length).map((value) => JSON.stringify(value)).join(",") + (this.done ? "]" : "");
	}
};
const arrayRetryStarts = /* @__PURE__ */ new WeakSet();
const arrayOutputSnapshots = /* @__PURE__ */ new WeakMap();
function createArrayOutputChunk(part, snapshot) {
	const chunk = {
		part,
		get partialOutput() {
			return snapshot.partial;
		}
	};
	arrayOutputSnapshots.set(chunk, snapshot);
	return chunk;
}
function getArrayOutputSnapshot(chunk) {
	return arrayOutputSnapshots.get(chunk);
}
const arrayStreamParserFactories = /* @__PURE__ */ new WeakMap();
function createArrayStreamParser(output) {
	return arrayStreamParserFactories.get(output)?.();
}
/**
* Scan only new text and parse/validate each delimited element once. Keep the
* last element pending until another starts or the enclosing object closes,
* matching the partial JSON parser's treatment of an incomplete response.
* Nonstandard envelopes and malformed JSON use the existing partial parser.
*/
function createArrayOutputStreamParser(schema, skipInvalidElements) {
	let phase = 0;
	let prefix = "";
	let elementText = "";
	let depth = 0;
	let inString = false;
	let escaped = false;
	let afterComma = false;
	let pending = [];
	const elements = [];
	let publishedCount;
	async function finishElement() {
		const parsed = await safeParseJSON({ text: elementText });
		if (!parsed.success) return false;
		const validated = await safeValidateTypes({
			value: parsed.value,
			schema
		});
		if (validated.success) pending = [validated.value];
		else if (!skipInvalidElements) return false;
		elementText = "";
		return true;
	}
	function publishPending() {
		elements.push(...pending);
		pending = [];
	}
	return async (textDelta) => {
		for (const char of textDelta) {
			if (phase === 0) {
				prefix += char;
				if (char === "[") {
					if (!/^\s*\{\s*"elements"\s*:\s*\[$/.test(prefix)) return "fallback";
					phase = 1;
				} else if (prefix.length > 256) return "fallback";
				continue;
			}
			if (phase === 2 || phase === 3) {
				if (/\s/.test(char)) continue;
				if (phase === 2 && char === "}") {
					publishPending();
					phase = 3;
					continue;
				}
				return "fallback";
			}
			if (!inString && depth === 0 && (char === "," || char === "]")) {
				if (elementText.length > 0) {
					if (!await finishElement()) return "fallback";
				} else if (char === "," || afterComma) return "fallback";
				afterComma = char === ",";
				if (char === "]") phase = 2;
				continue;
			}
			if (elementText.length === 0) {
				if (/\s/.test(char)) continue;
				publishPending();
				afterComma = false;
			}
			elementText += char;
			if (inString) {
				if (escaped) escaped = false;
				else if (char === "\\") escaped = true;
				else if (char === "\"") inString = false;
			} else if (char === "\"") inString = true;
			else if (char === "{" || char === "[") depth++;
			else if (char === "}" || char === "]") depth--;
		}
		if (phase === 0 || publishedCount === elements.length) return;
		const snapshot = new ArrayOutputSnapshot(elements, publishedCount, phase === 3);
		publishedCount = elements.length;
		return snapshot;
	};
}
// src/util/fix-json.ts
function fixJson(input) {
	const stack = ["ROOT"];
	let lastValidIndex = -1;
	let literalStart = null;
	let unicodeEscapeDigits = 0;
	function isHexDigit(char) {
		return char >= "0" && char <= "9" || char >= "A" && char <= "F" || char >= "a" && char <= "f";
	}
	function processValueStart(char, i, swapState) {
		switch (char) {
			case "\"":
				lastValidIndex = i;
				stack.pop();
				stack.push(swapState);
				stack.push("INSIDE_STRING");
				break;
			case "f":
			case "t":
			case "n":
				lastValidIndex = i;
				literalStart = i;
				stack.pop();
				stack.push(swapState);
				stack.push("INSIDE_LITERAL");
				break;
			case "-":
				stack.pop();
				stack.push(swapState);
				stack.push("INSIDE_NUMBER");
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7":
			case "8":
			case "9":
				lastValidIndex = i;
				stack.pop();
				stack.push(swapState);
				stack.push("INSIDE_NUMBER");
				break;
			case "{":
				lastValidIndex = i;
				stack.pop();
				stack.push(swapState);
				stack.push("INSIDE_OBJECT_START");
				break;
			case "[":
				lastValidIndex = i;
				stack.pop();
				stack.push(swapState);
				stack.push("INSIDE_ARRAY_START");
		}
	}
	function processAfterObjectValue(char, i) {
		switch (char) {
			case ",":
				stack.pop();
				stack.push("INSIDE_OBJECT_AFTER_COMMA");
				break;
			case "}":
				lastValidIndex = i;
				stack.pop();
		}
	}
	function processAfterArrayValue(char, i) {
		switch (char) {
			case ",":
				stack.pop();
				stack.push("INSIDE_ARRAY_AFTER_COMMA");
				break;
			case "]":
				lastValidIndex = i;
				stack.pop();
		}
	}
	for (let i = 0; i < input.length; i++) {
		const char = input[i];
		switch (stack[stack.length - 1]) {
			case "ROOT":
				processValueStart(char, i, "FINISH");
				break;
			case "INSIDE_OBJECT_START":
				switch (char) {
					case "\"":
						stack.pop();
						stack.push("INSIDE_OBJECT_KEY");
						break;
					case "}":
						lastValidIndex = i;
						stack.pop();
				}
				break;
			case "INSIDE_OBJECT_AFTER_COMMA":
				switch (char) {
					case "\"":
						stack.pop();
						stack.push("INSIDE_OBJECT_KEY");
				}
				break;
			case "INSIDE_OBJECT_KEY":
				switch (char) {
					case "\"":
						stack.pop();
						stack.push("INSIDE_OBJECT_AFTER_KEY");
				}
				break;
			case "INSIDE_OBJECT_AFTER_KEY":
				switch (char) {
					case ":":
						stack.pop();
						stack.push("INSIDE_OBJECT_BEFORE_VALUE");
				}
				break;
			case "INSIDE_OBJECT_BEFORE_VALUE":
				processValueStart(char, i, "INSIDE_OBJECT_AFTER_VALUE");
				break;
			case "INSIDE_OBJECT_AFTER_VALUE":
				processAfterObjectValue(char, i);
				break;
			case "INSIDE_STRING":
				switch (char) {
					case "\"":
						stack.pop();
						lastValidIndex = i;
						break;
					case "\\":
						stack.push("INSIDE_STRING_ESCAPE");
						break;
					default: lastValidIndex = i;
				}
				break;
			case "INSIDE_ARRAY_START":
				switch (char) {
					case "]":
						lastValidIndex = i;
						stack.pop();
						break;
					default: processValueStart(char, i, "INSIDE_ARRAY_AFTER_VALUE");
				}
				break;
			case "INSIDE_ARRAY_AFTER_VALUE":
				switch (char) {
					case ",":
						stack.pop();
						stack.push("INSIDE_ARRAY_AFTER_COMMA");
						break;
					case "]":
						lastValidIndex = i;
						stack.pop();
						break;
					default: lastValidIndex = i;
				}
				break;
			case "INSIDE_ARRAY_AFTER_COMMA":
				processValueStart(char, i, "INSIDE_ARRAY_AFTER_VALUE");
				break;
			case "INSIDE_STRING_ESCAPE":
				stack.pop();
				if (char === "u") {
					unicodeEscapeDigits = 0;
					stack.push("INSIDE_STRING_UNICODE_ESCAPE");
				} else lastValidIndex = i;
				break;
			case "INSIDE_STRING_UNICODE_ESCAPE":
				if (isHexDigit(char)) {
					unicodeEscapeDigits++;
					if (unicodeEscapeDigits === 4) {
						stack.pop();
						lastValidIndex = i;
					}
				}
				break;
			case "INSIDE_NUMBER":
				switch (char) {
					case "0":
					case "1":
					case "2":
					case "3":
					case "4":
					case "5":
					case "6":
					case "7":
					case "8":
					case "9":
						lastValidIndex = i;
						break;
					case "e":
					case "E":
					case "-":
					case ".": break;
					case ",":
						stack.pop();
						if (stack[stack.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") processAfterArrayValue(char, i);
						if (stack[stack.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") processAfterObjectValue(char, i);
						break;
					case "}":
						stack.pop();
						if (stack[stack.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") processAfterObjectValue(char, i);
						break;
					case "]":
						stack.pop();
						if (stack[stack.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") processAfterArrayValue(char, i);
						break;
					default: stack.pop();
				}
				break;
			case "INSIDE_LITERAL": {
				const partialLiteral = input.substring(literalStart, i + 1);
				if (!"false".startsWith(partialLiteral) && !"true".startsWith(partialLiteral) && !"null".startsWith(partialLiteral)) {
					stack.pop();
					if (stack[stack.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") processAfterObjectValue(char, i);
					else if (stack[stack.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") processAfterArrayValue(char, i);
				} else lastValidIndex = i;
				break;
			}
		}
	}
	let result = input.slice(0, lastValidIndex + 1);
	for (let i = stack.length - 1; i >= 0; i--) switch (stack[i]) {
		case "INSIDE_STRING":
			result += "\"";
			break;
		case "INSIDE_OBJECT_KEY":
		case "INSIDE_OBJECT_AFTER_KEY":
		case "INSIDE_OBJECT_AFTER_COMMA":
		case "INSIDE_OBJECT_START":
		case "INSIDE_OBJECT_BEFORE_VALUE":
		case "INSIDE_OBJECT_AFTER_VALUE":
			result += "}";
			break;
		case "INSIDE_ARRAY_START":
		case "INSIDE_ARRAY_AFTER_COMMA":
		case "INSIDE_ARRAY_AFTER_VALUE":
			result += "]";
			break;
		case "INSIDE_LITERAL": {
			const partialLiteral = input.substring(literalStart, input.length);
			if ("true".startsWith(partialLiteral)) result += "true".slice(partialLiteral.length);
			else if ("false".startsWith(partialLiteral)) result += "false".slice(partialLiteral.length);
			else if ("null".startsWith(partialLiteral)) result += "null".slice(partialLiteral.length);
		}
	}
	return result;
}
// src/util/parse-partial-json.ts
async function parsePartialJson(jsonText) {
	if (jsonText === void 0) return {
		value: void 0,
		state: "undefined-input"
	};
	let result = await safeParseJSON({ text: jsonText });
	if (result.success) return {
		value: result.value,
		state: "successful-parse"
	};
	result = await safeParseJSON({ text: fixJson(jsonText) });
	if (result.success) return {
		value: result.value,
		state: "repaired-parse"
	};
	return {
		value: void 0,
		state: "failed-parse"
	};
}
// src/util/canonical-hash.ts
const encoder = new TextEncoder();
/**
* Deterministic JSON serialization: object keys are sorted so that two
* structurally-equal values always produce the same string regardless of key
* insertion order. Used as the input to content hashing.
*/
function canonicalJSON(value) {
	if (value === null || value === void 0) return JSON.stringify(value);
	if (typeof value !== "object") return JSON.stringify(value);
	if (Array.isArray(value)) return `[${value.map((element) => element === void 0 ? "null" : canonicalJSON(element)).join(",")}]`;
	return `{${Object.keys(value).sort().map((k) => `${JSON.stringify(k)}:${canonicalJSON(value[k])}`).join(",")}}`;
}
function toBase64url(bytes) {
	return convertUint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
/**
* Canonical SHA-256 digest (base64url) of an arbitrary JSON-serializable value.
*/
async function hashCanonical(value) {
	const digest = await crypto.subtle.digest("SHA-256", encoder.encode(canonicalJSON(value)));
	return toBase64url(new Uint8Array(digest));
}
// src/util/merge-callbacks.ts
/**
* Creates an async callback that invokes the provided callbacks in parallel.
* Undefined callbacks are skipped, and thrown or rejected callback errors are
* ignored.
*
* @param callbacks The callbacks to invoke for each event.
* @returns A callback that forwards each event to all callbacks and waits for
* them to settle.
*/
function mergeCallbacks(...callbacks) {
	return async (event) => {
		await Promise.allSettled(callbacks.map(async (callback) => {
			await callback?.(event);
		}));
	};
}
// src/util/is-node-runtime.ts
function isNodeRuntime() {
	return globalThis.process?.release?.name === "node";
}
// src/util/is-deep-equal-data.ts
/**
* Performs a deep-equal comparison of two parsed JSON objects.
*
* @param {any} obj1 - The first object to compare.
* @param {any} obj2 - The second object to compare.
* @returns {boolean} - Returns true if the two objects are deeply equal, false otherwise.
*/
function isDeepEqualData(obj1, obj2) {
	if (obj1 === obj2) return true;
	if (obj1 == null || obj2 == null) return false;
	if (typeof obj1 !== "object" && typeof obj2 !== "object") return obj1 === obj2;
	if (obj1.constructor !== obj2.constructor) return false;
	if (obj1 instanceof Date && obj2 instanceof Date) return obj1.getTime() === obj2.getTime();
	if (Array.isArray(obj1)) {
		if (obj1.length !== obj2.length) return false;
		for (let i = 0; i < obj1.length; i++) if (!isDeepEqualData(obj1[i], obj2[i])) return false;
		return true;
	}
	const keys1 = Object.keys(obj1);
	const keys2 = Object.keys(obj2);
	if (keys1.length !== keys2.length) return false;
	for (const key of keys1) {
		if (!keys2.includes(key)) return false;
		if (!isDeepEqualData(obj1[key], obj2[key])) return false;
	}
	return true;
}
// src/util/prepare-headers.ts
function prepareHeaders(headers, defaultHeaders) {
	const responseHeaders = new Headers(headers ?? {});
	for (const [key, value] of Object.entries(defaultHeaders)) if (!responseHeaders.has(key)) responseHeaders.set(key, value);
	return responseHeaders;
}
// src/util/write-to-server-response.ts
/**
* Writes the content of a stream to a server response.
*
* When the client disconnects before the stream has been fully written
* (premature `close`), the stream is cancelled so that upstream resources
* can be released, and no further chunks are written.
*/
function writeToServerResponse({ response, status, statusText, headers, stream }) {
	const statusCode = status ?? 200;
	if (headers != null) response.setHeaders(headers);
	if (statusText !== void 0) response.writeHead(statusCode, statusText);
	else response.writeHead(statusCode);
	const reader = stream.getReader();
	let clientDisconnected = false;
	let onDisconnect;
	const handleClose = () => {
		if (response.writableFinished) return;
		clientDisconnected = true;
		onDisconnect?.();
		reader.cancel(/* @__PURE__ */ new Error("Client disconnected.")).catch(() => {});
	};
	response.once("close", handleClose);
	if (response.destroyed) handleClose();
	const read = async () => {
		try {
			while (true) {
				const { done, value } = await reader.read();
				if (done || clientDisconnected || response.destroyed) break;
				const canContinue = response.write(value);
				const flush = response.flush;
				if (typeof flush === "function") flush.call(response);
				if (!canContinue) {
					await new Promise((resolve) => {
						onDisconnect = resolve;
						response.once("drain", resolve);
					});
					onDisconnect = void 0;
				}
			}
		} finally {
			response.off("close", handleClose);
			if (clientDisconnected || response.destroyed) reader.cancel().catch(() => {});
			else response.end();
		}
	};
	return read();
}
// src/ui-message-stream/ui-message-stream-headers.ts
const UI_MESSAGE_STREAM_HEADERS = {
	"content-type": "text/event-stream",
	"cache-control": "no-cache",
	connection: "keep-alive",
	"x-vercel-ai-ui-message-stream": "v1",
	"x-accel-buffering": "no"
};
// src/util/normalize-json-value.ts
const invalid = Symbol("invalid");
/**
* Validates that a value is a JSON value: `null`, a string, a finite number, a
* boolean, an array of JSON values, or a plain object with JSON values.
*
* The value is validated in a single pass that does not allocate memory for
* its valid parts, so that validating untrusted input costs little more than
* the input itself. A recursive union schema tries (and reports the issues of)
* every alternative for every nested value and returns a copy of the value.
*
* It accepts the same values as a record schema of JSON values, except that a
* JSON value cannot contain itself:
*
* - Object properties can be `undefined`. Array elements cannot.
* - Objects must be plain objects without enumerable symbol keys.
* - Own `__proto__` keys are removed. Only the objects with such a key and the
*   arrays and objects that contain them are copied. Everything else is
*   returned as is.
*
* @returns The JSON value, or the path to the first invalid value.
*/
function normalizeJsonValue(value) {
	const path = [];
	const normalized = normalize(value, path, /* @__PURE__ */ new Set());
	return normalized === invalid ? {
		success: false,
		path
	} : {
		success: true,
		value: normalized
	};
}
/**
* Returns the normalized value, or `invalid` with the path to the invalid
* value in `path`.
*
* @param ancestors - The arrays and objects that contain `value`. Tracking
* them instead of all visited values detects cycles with memory proportional
* to the nesting depth.
*/
function normalize(value, path, ancestors) {
	switch (typeof value) {
		case "string":
		case "boolean": return value;
		case "number": return Number.isFinite(value) ? value : invalid;
		case "object": {
			if (value === null) return value;
			if (ancestors.has(value)) return invalid;
			ancestors.add(value);
			const normalized = Array.isArray(value) ? normalizeArray(value, path, ancestors) : normalizeObject(value, path, ancestors);
			ancestors.delete(value);
			return normalized;
		}
		default: return invalid;
	}
}
function normalizeArray(array, path, ancestors) {
	let copy;
	for (let index = 0; index < array.length; index++) {
		const element = array[index];
		path.push(index);
		const normalized = normalize(element, path, ancestors);
		if (normalized === invalid) return invalid;
		path.pop();
		if (copy != null) copy.push(normalized);
		else if (normalized !== element) {
			copy = array.slice(0, index);
			copy.push(normalized);
		}
	}
	return copy ?? array;
}
function normalizeObject(object, path, ancestors) {
	if (!isPlainObject(object) || hasEnumerableSymbolKey(object)) return invalid;
	const keys = Object.keys(object);
	let copy;
	for (let index = 0; index < keys.length; index++) {
		const key = keys[index];
		if (key === "__proto__") {
			copy ??= copyProperties(object, keys, index);
			continue;
		}
		const property = object[key];
		let normalized = property;
		if (property !== void 0) {
			path.push(key);
			normalized = normalize(property, path, ancestors);
			if (normalized === invalid) return invalid;
			path.pop();
		}
		if (copy != null) copy[key] = normalized;
		else if (normalized !== property) {
			copy = copyProperties(object, keys, index);
			copy[key] = normalized;
		}
	}
	return copy ?? object;
}
/**
* Copies the properties of the first `count` keys, which are known to be valid.
*/
function copyProperties(object, keys, count) {
	const copy = {};
	for (let index = 0; index < count; index++) copy[keys[index]] = object[keys[index]];
	return copy;
}
/**
* Same check as record schemas, which accepts plain objects from other realms
* and objects without a prototype.
*/
function isPlainObject(object) {
	const constructor = object.constructor;
	if (typeof constructor !== "function") return true;
	const prototype = constructor.prototype;
	return prototype !== null && typeof prototype === "object" && Object.prototype.hasOwnProperty.call(prototype, "isPrototypeOf");
}
function hasEnumerableSymbolKey(object) {
	const symbols = Object.getOwnPropertySymbols(object);
	for (let index = 0; index < symbols.length; index++) if (Object.prototype.propertyIsEnumerable.call(object, symbols[index])) return true;
	return false;
}
// src/util/create-id-map.ts
/**
* Creates a string-keyed map without an object prototype.
*
* Use this for lookup tables keyed by IDs or names that may come from outside
* the SDK, such as streamed chunk IDs or tool call IDs. Unlike `{}`, these maps
* do not inherit `__proto__`, `constructor`, or other Object prototype members,
* so a missing untrusted key cannot resolve to a shared prototype object.
*/
function createIdMap() {
	return Object.create(null);
}
// src/ui/ui-messages.ts
/**
* Check if a message part is a data part.
*/
function isDataUIPart(part) {
	return part.type.startsWith("data-");
}
/**
* Type guard to check if a message part is a text part.
*/
function isTextUIPart(part) {
	return part.type === "text";
}
/**
* Type guard to check if a message part is a custom part.
*/
function isCustomContentUIPart(part) {
	return part.type === "custom";
}
/**
* Type guard to check if a message part is a file part.
*/
function isFileUIPart(part) {
	return part.type === "file";
}
/**
* Type guard to check if a message part is a reasoning file part.
*/
function isReasoningFileUIPart(part) {
	return part.type === "reasoning-file";
}
/**
* Type guard to check if a message part is a reasoning part.
*/
function isReasoningUIPart(part) {
	return part.type === "reasoning";
}
/**
* Check if a message part is a static tool part.
*
* Static tools are tools for which the types are known at development time.
*/
function isStaticToolUIPart(part) {
	return part.type.startsWith("tool-");
}
/**
* Check if a message part is a dynamic tool part.
*
* Dynamic tools are tools for which the input and output types are unknown.
*/
function isDynamicToolUIPart(part) {
	return part.type === "dynamic-tool";
}
/**
* Check if a message part is a tool part.
*
* Tool parts are either static or dynamic tools.
*
* Use `isStaticToolUIPart` or `isDynamicToolUIPart` to check the type of the tool.
*/
function isToolUIPart(part) {
	return isStaticToolUIPart(part) || isDynamicToolUIPart(part);
}
/**
* Check if a message part is a tool output error part.
*
* This works for both static and dynamic tools.
*/
function isToolOutputErrorUIPart(part) {
	return isToolUIPart(part) && part.state === "output-error";
}
/**
* Returns the name of the static tool.
*
* The possible values are the keys of the tool set.
*/
function getStaticToolName(part) {
	return part.type.split("-").slice(1).join("-");
}
/**
* Returns the name of the tool (static or dynamic).
*
* This function will not restrict the name to the keys of the tool set.
* If you need to restrict the name to the keys of the tool set, use `getStaticToolName` instead.
*/
function getToolName(part) {
	return isDynamicToolUIPart(part) ? part.toolName : getStaticToolName(part);
}
/**
* @deprecated Use getToolName instead.
*/
const getToolOrDynamicToolName = getToolName;
// src/util/async-iterable-stream.ts
/**
* Wraps a ReadableStream and returns an object that is both a ReadableStream and an AsyncIterable.
* This enables consumption of the stream using for-await-of, with proper resource cleanup on early exit or error.
*
* @template T The type of the stream's chunks.
* @param source The source ReadableStream to wrap.
* @returns An AsyncIterableStream that can be used as both a ReadableStream and an AsyncIterable.
*/
function createAsyncIterableStream(source) {
	return asAsyncIterableStream(source.pipeThrough(new TransformStream()));
}
/**
* Attaches the async iterator protocol to an existing ReadableStream in place,
* turning it into an AsyncIterableStream without piping through an additional
* TransformStream.
*
* Use this when the stream is already known to be fresh and exclusively owned
* (e.g. the readable side of a TransformStream created for this consumer).
* Adding an extra `pipeThrough` in that situation creates a chain of two
* transforms fed by an active upstream pipe, which can surface a spurious
* unhandled `undefined` rejection when the consumer cancels early (observed on
* Node.js 26). {@link createAsyncIterableStream} wraps this after adding a
* fresh transform for callers that may pass shared or locked streams.
*
* @template T The type of the stream's chunks.
* @param stream The ReadableStream to augment. It must be fresh and unlocked.
* @returns The same stream, augmented with the async iterator protocol.
*/
function asAsyncIterableStream(stream) {
	/**
	* Implements the async iterator protocol for the stream.
	* Ensures proper cleanup (cancelling and releasing the reader) on completion, early exit, or error.
	*/
	stream[Symbol.asyncIterator] = function() {
		const reader = this.getReader();
		let finished = false;
		/**
		* Cleans up the reader by cancelling and releasing the lock.
		*/
		async function cleanup(cancelStream) {
			if (finished) return;
			finished = true;
			try {
				if (cancelStream) await reader.cancel?.();
			} finally {
				try {
					reader.releaseLock();
				} catch {}
			}
		}
		return {
			/**
			* Reads the next chunk from the stream.
			* @returns A promise resolving to the next IteratorResult.
			*/
			async next() {
				if (finished) return {
					done: true,
					value: void 0
				};
				let result;
				try {
					result = await reader.read();
				} catch (error) {
					await cleanup(false);
					throw error;
				}
				const { done, value } = result;
				if (done) {
					await cleanup(true);
					return {
						done: true,
						value: void 0
					};
				}
				return {
					done: false,
					value
				};
			},
			/**
			* May be called on early exit (e.g., break from for-await) or after completion.
			* Ensures the stream is cancelled and resources are released.
			* @returns A promise resolving to a completed IteratorResult.
			*/
			async return() {
				await cleanup(true);
				return {
					done: true,
					value: void 0
				};
			},
			/**
			* Called on early exit with error.
			* Ensures the stream is cancelled and resources are released, then rethrows the error.
			* @param err The error to throw.
			* @returns A promise that rejects with the provided error.
			*/
			async throw(err) {
				await cleanup(true);
				throw err;
			}
		};
	};
	return stream;
}
// src/util/consume-stream.ts
/**
* Consumes a ReadableStream until it's fully read.
*
* This function reads the stream chunk by chunk until the stream is exhausted.
* It doesn't process or return the data from the stream; it simply ensures
* that the entire stream is read.
*
* @param options - The options for consuming the stream.
* @param options.stream - The ReadableStream to be consumed.
* @param options.onError - Optional callback to handle errors that occur during consumption.
* @returns A promise that resolves when the stream is fully consumed.
*/
async function consumeStream({ stream, onError, abortSignal }) {
	const reader = stream.getReader();
	const cancelOnAbort = () => {
		reader.cancel().catch(() => {});
	};
	if (abortSignal?.aborted) cancelOnAbort();
	else abortSignal?.addEventListener("abort", cancelOnAbort, { once: true });
	try {
		while (true) {
			const { done } = await reader.read();
			if (done) break;
		}
	} catch (error) {
		onError?.(error);
	} finally {
		abortSignal?.removeEventListener("abort", cancelOnAbort);
		reader.releaseLock();
	}
}
// src/util/create-resolvable-promise.ts
/**
* Creates a Promise with externally accessible resolve and reject functions.
*
* @template T - The type of the value that the Promise will resolve to.
* @returns An object containing:
*   - promise: A Promise that can be resolved or rejected externally.
*   - resolve: A function to resolve the Promise with a value of type T.
*   - reject: A function to reject the Promise with an error.
*/
function createResolvablePromise() {
	let resolve;
	let reject;
	return {
		promise: new Promise((res, rej) => {
			resolve = res;
			reject = rej;
		}),
		resolve,
		reject
	};
}
// src/util/create-stitchable-stream.ts
/**
* Creates a stitchable stream that can pipe one stream at a time.
*
* @template T - The type of values emitted by the streams.
* @returns {Object} An object containing the stitchable stream and control methods.
*/
function createStitchableStream() {
	let innerStreams = [];
	let controller = null;
	let isClosed = false;
	let isCancelled = false;
	let waitForNewStream = createResolvablePromise();
	const terminate = () => {
		if (isCancelled) return;
		isClosed = true;
		waitForNewStream.resolve();
		innerStreams.forEach(({ reader, onCancel }) => {
			onCancel?.();
			reader.cancel();
		});
		innerStreams = [];
		controller?.close();
	};
	const processPull = async () => {
		if (isCancelled) return;
		if (isClosed && innerStreams.length === 0) {
			controller?.close();
			return;
		}
		if (innerStreams.length === 0) {
			waitForNewStream = createResolvablePromise();
			await waitForNewStream.promise;
			return await processPull();
		}
		const currentStream = innerStreams[0];
		try {
			const { value, done } = await currentStream.reader.read();
			if (isCancelled) return;
			if (done) {
				innerStreams.shift();
				if (innerStreams.length === 0 && isClosed) controller?.close();
				else await processPull();
			} else controller?.enqueue(value);
		} catch (error) {
			if (isCancelled) return;
			currentStream.onError?.(error);
			controller?.error(error);
			innerStreams.shift();
			terminate();
		}
	};
	return {
		stream: new ReadableStream({
			start(controllerParam) {
				controller = controllerParam;
			},
			pull: processPull,
			async cancel() {
				isCancelled = true;
				isClosed = true;
				waitForNewStream.resolve();
				for (const { reader, onCancel } of innerStreams) {
					onCancel?.();
					await reader.cancel();
				}
				innerStreams = [];
			}
		}),
		addStream: (innerStream, callbacks) => {
			if (isCancelled) {
				callbacks?.onCancel?.();
				innerStream.cancel().catch(() => {});
				return;
			}
			if (isClosed) throw new Error("Cannot add inner stream: outer stream is closed");
			innerStreams.push({
				reader: innerStream.getReader(),
				...callbacks
			});
			waitForNewStream.resolve();
		},
		/**
		* Gracefully close the outer stream. This will let the inner streams
		* finish processing and then close the outer stream.
		*/
		close: () => {
			if (isCancelled) return;
			isClosed = true;
			waitForNewStream.resolve();
			if (innerStreams.length === 0) controller?.close();
		},
		/**
		* Immediately close the outer stream. This will cancel all inner streams
		* and close the outer stream.
		*/
		terminate
	};
}
// src/util/is-caused-by-abort.ts
/**
* Checks if the error is an abort or timeout error, or is caused by one.
* Providers can wrap the abort or timeout error, e.g. as the cause of an
* API call error.
*/
function isCausedByAbort(error) {
	let current = error;
	for (let depth = 0; current != null && depth < 5; depth++) {
		if (isAbortError(current)) return true;
		current = current.cause;
	}
	return false;
}
// src/util/set-own.ts
/**
* Writes an enumerable own property without invoking inherited setters such as
* `Object.prototype.__proto__`. Keeps the target object's prototype unchanged.
*/
function setOwn(object, key, value) {
	Object.defineProperty(object, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
}
// src/model/get-embedding-model-max-input-bytes-per-call.ts
function getEmbeddingModelMaxInputBytesPerCall(model) {
	return model[EXPERIMENTAL_EMBEDDING_MODEL_MAX_INPUT_BYTES_PER_CALL];
}
// src/model/get-embedding-model-provider-options-transformer.ts
function getEmbeddingModelProviderOptionsTransformer(model) {
	return model[EXPERIMENTAL_EMBEDDING_MODEL_PROVIDER_OPTIONS_TRANSFORMER];
}
// src/util/split-array.ts
/**
* Splits an array into chunks of a specified size.
*
* @template T - The type of elements in the array.
* @param {T[]} array - The array to split.
* @param {number} chunkSize - The size of each chunk.
* @returns {T[][]} - A new array containing the chunks.
* @throws {InvalidArgumentError} If the chunk size is not greater than 0.
*/
function splitArray(array, chunkSize) {
	if (chunkSize <= 0) throw new InvalidArgumentError({
		parameter: "chunkSize",
		value: chunkSize,
		message: "chunkSize must be greater than 0"
	});
	const result = [];
	for (let i = 0; i < array.length; i += chunkSize) result.push(array.slice(i, i + chunkSize));
	return result;
}
// src/util/cosine-similarity.ts
/**
* Calculates the cosine similarity between two vectors. This is a useful metric for
* comparing the similarity of two vectors such as embeddings.
*
* @param vector1 - The first vector.
* @param vector2 - The second vector.
*
* @returns The cosine similarity between vector1 and vector2, or 0 if either vector is the zero vector.
*
* @throws {InvalidArgumentError} If the vectors do not have the same length.
*/
function cosineSimilarity(vector1, vector2) {
	if (vector1.length !== vector2.length) throw new InvalidArgumentError({
		parameter: "vector1,vector2",
		value: {
			vector1Length: vector1.length,
			vector2Length: vector2.length
		},
		message: `Vectors must have the same length`
	});
	const n = vector1.length;
	if (n === 0) return 0;
	let magnitudeSquared1 = 0;
	let magnitudeSquared2 = 0;
	let dotProduct = 0;
	for (let i = 0; i < n; i++) {
		const value1 = vector1[i];
		const value2 = vector2[i];
		magnitudeSquared1 += value1 * value1;
		magnitudeSquared2 += value2 * value2;
		dotProduct += value1 * value2;
	}
	return magnitudeSquared1 === 0 || magnitudeSquared2 === 0 ? 0 : dotProduct / (Math.sqrt(magnitudeSquared1) * Math.sqrt(magnitudeSquared2));
}
// src/util/download/create-download.ts
/**
* Creates a download function with configurable options.
*
* @param options - Configuration options for the download function.
* @param options.maxBytes - Maximum allowed download size in bytes. Default: 2 GiB.
* @param options.fetch - Fetch transport, e.g. guarded-fetch for DNS validation on Node.js.
* @returns A download function that can be passed to `transcribe()`,
* `experimental_generateVideo()`, or as `experimental_download` to
* `generateText()` and `streamText()`.
*/
function createDownload(options) {
	const download$1 = ({ url, abortSignal }) => download({
		url,
		maxBytes: options?.maxBytes,
		abortSignal,
		fetch: options?.fetch
	});
	return ((requests) => Array.isArray(requests) ? Promise.all(requests.map((request) => request.isUrlSupportedByModel ? null : download$1(request))) : download$1(requests));
}
// src/util/data-url.ts
const { atob } = globalThis;
/**
* Converts a base64-encoded data URL of type text/* to a text string.
*
* @deprecated Use `await (await fetch(dataUrl)).text()` or decode the base64
* payload directly. Will be removed in the next major version.
* @throws {InvalidArgumentError} If the data URL is malformed or cannot be decoded.
*/
function getTextFromDataUrl(dataUrl) {
	const [header, base64Content] = dataUrl.split(",");
	const mediaType = header.split(";")[0].split(":")[1];
	const charsetMatch = /(?:^|;)\s*charset\s*=\s*(?:"([^"]+)"|([^;\s]+))/i.exec(header);
	const charset = charsetMatch?.[1] ?? charsetMatch?.[2];
	if (mediaType == null || base64Content == null) throw new InvalidArgumentError({
		parameter: "dataUrl",
		value: dataUrl,
		message: "Invalid data URL format"
	});
	try {
		const byteString = atob(base64Content);
		if (charset == null) return byteString;
		return new TextDecoder(charset).decode(Uint8Array.from(byteString, (byte) => byte.codePointAt(0)));
	} catch {
		throw new InvalidArgumentError({
			parameter: "dataUrl",
			value: dataUrl,
			message: "Error decoding data URL"
		});
	}
}
// src/util/serial-job-executor.ts
var SerialJobExecutor = class {
	constructor() {
		this.queue = [];
		this.isProcessing = false;
		this.idleWaiters = [];
	}
	async processQueue() {
		if (this.isProcessing) return;
		this.isProcessing = true;
		try {
			while (this.queue.length > 0) {
				await this.queue[0]();
				this.queue.shift();
			}
		} finally {
			this.isProcessing = false;
			for (const resolve of this.idleWaiters.splice(0)) resolve();
		}
	}
	async run(job) {
		return new Promise((resolve, reject) => {
			this.queue.push(async () => {
				try {
					await job();
					resolve();
				} catch (error) {
					reject(error);
				}
			});
			this.processQueue();
		});
	}
	async waitForIdle() {
		if (!this.isProcessing && this.queue.length === 0) return;
		await new Promise((resolve) => {
			this.idleWaiters.push(resolve);
		});
	}
};
// src/util/simulate-readable-stream.ts
/**
* Creates a ReadableStream that emits the provided values with an optional delay between each value.
*
* @param options - The configuration options
* @param options.chunks - Array of values to be emitted by the stream
* @param options.initialDelayInMs - Optional initial delay in milliseconds before emitting the first value (default: 0). Can be set to `null` to skip the initial delay. The difference between `initialDelayInMs: null` and `initialDelayInMs: 0` is that `initialDelayInMs: null` will emit the values without any delay, while `initialDelayInMs: 0` will emit the values with a delay of 0 milliseconds.
* @param options.chunkDelayInMs - Optional delay in milliseconds between emitting each value (default: 0). Can be set to `null` to skip the delay. The difference between `chunkDelayInMs: null` and `chunkDelayInMs: 0` is that `chunkDelayInMs: null` will emit the values without any delay, while `chunkDelayInMs: 0` will emit the values with a delay of 0 milliseconds.
* @returns A ReadableStream that emits the provided values
*/
function simulateReadableStream({ chunks, initialDelayInMs = 0, chunkDelayInMs = 0, _internal }) {
	const delay$1 = _internal?.delay ?? delay;
	let index = 0;
	return new ReadableStream({ async pull(controller) {
		if (index < chunks.length) {
			await delay$1(index === 0 ? initialDelayInMs : chunkDelayInMs);
			controller.enqueue(chunks[index++]);
		} else controller.close();
	} });
}
// src/messages/summary-message.ts
/**
* Marks any model message as a compaction summary by setting `summary: true`
* on the message.
*
* `summary` is never forwarded to model providers or AI Gateway. Preserves the
* input message type and all custom fields (such as Eve's `kind`) as well as
* existing `providerOptions`.
*/
function markSummaryMessage(message) {
	return {
		...message,
		summary: true
	};
}
/**
* Creates a `user` model message marked as a compaction summary.
*/
function createSummaryMessage(content) {
	return markSummaryMessage({
		role: "user",
		content
	});
}
/**
* Returns `true` when `message` has `summary === true` (for example, via
* `markSummaryMessage` or `createSummaryMessage`).
*/
function isSummaryMessage(message) {
	return message.summary === true;
}
/**
* Extracts marked summary messages from `messages` so a compaction strategy can
* fold the previous summary into an updated summary in place.
*/
function extractSummary(messages) {
	let summary;
	let summaryIndex = -1;
	const remaining = [];
	for (let i = 0; i < messages.length; i++) {
		const message = messages[i];
		if (isSummaryMessage(message)) {
			summary = message;
			summaryIndex = i;
		} else remaining.push(message);
	}
	return {
		summary,
		summaryIndex,
		messages: remaining
	};
}
// src/messages/group-message-exchanges.ts
/**
* Returns `true` when `message` is an assistant message containing only
* provider `custom` parts (such as native compaction checkpoints).
*/
function isCustomMessage(message) {
	return message.role === "assistant" && Array.isArray(message.content) && message.content.length > 0 && message.content.every((part) => part.type === "custom");
}
function collectLastToolResultIndices(messages) {
	const lastResultIndex = /* @__PURE__ */ new Map();
	for (let i = 0; i < messages.length; i++) {
		const content = messages[i].content;
		if (typeof content === "string") continue;
		for (const part of content) if (part.type === "tool-result") lastResultIndex.set(part.toolCallId, i);
	}
	return lastResultIndex;
}
function collectPendingIds(message, messageIndex, pendingToolCalls, pendingApprovals, lastResultIndexByToolCallId) {
	if (typeof message.content === "string") return false;
	let hasToolActivity = false;
	for (const part of message.content) if (part.type === "tool-call") {
		const hasDeferredResult = part.providerExecuted === true && (lastResultIndexByToolCallId.get(part.toolCallId) ?? -1) > messageIndex;
		if (!part.providerExecuted || hasDeferredResult) {
			pendingToolCalls.add(part.toolCallId);
			hasToolActivity = true;
		}
	} else if (part.type === "tool-approval-request") {
		pendingApprovals.add(part.approvalId);
		hasToolActivity = true;
	} else if (part.type === "tool-result") pendingToolCalls.delete(part.toolCallId);
	else if (part.type === "tool-approval-response") pendingApprovals.delete(part.approvalId);
	return hasToolActivity;
}
/**
* Groups `messages` into atomic exchanges so callers never split an assistant
* tool call or approval request away from its corresponding tool results or
* approval responses.
*
* The grouping is lossless: `groupMessageExchanges(messages).flatMap(e => e.messages)`
* contains the exact input messages in their original order.
*/
function groupMessageExchanges(messages) {
	const lastResultIndexByToolCallId = collectLastToolResultIndices(messages);
	const exchanges = [];
	let i = 0;
	while (i < messages.length) {
		const message = messages[i];
		if (message.role === "system") {
			exchanges.push({
				kind: "system",
				messages: [message],
				startIndex: i,
				endIndex: i + 1
			});
			i++;
			continue;
		}
		if (message.role === "user") {
			exchanges.push({
				kind: "user",
				messages: [message],
				startIndex: i,
				endIndex: i + 1
			});
			i++;
			continue;
		}
		if (isCustomMessage(message)) {
			exchanges.push({
				kind: "custom",
				messages: [message],
				startIndex: i,
				endIndex: i + 1
			});
			i++;
			continue;
		}
		if (message.role === "tool") {
			const startIndex = i;
			const group = [message];
			i++;
			while (i < messages.length && messages[i].role === "tool") {
				group.push(messages[i]);
				i++;
			}
			exchanges.push({
				kind: "tool-exchange",
				messages: group,
				startIndex,
				endIndex: i
			});
			continue;
		}
		const pendingToolCalls = /* @__PURE__ */ new Set();
		const pendingApprovals = /* @__PURE__ */ new Set();
		const hasToolActivity = collectPendingIds(message, i, pendingToolCalls, pendingApprovals, lastResultIndexByToolCallId);
		const nextIsTool = i + 1 < messages.length && messages[i + 1].role === "tool";
		if (!hasToolActivity && !nextIsTool) {
			exchanges.push({
				kind: "assistant",
				messages: [message],
				startIndex: i,
				endIndex: i + 1
			});
			i++;
			continue;
		}
		const startIndex = i;
		const group = [message];
		i++;
		while (i < messages.length) {
			const next = messages[i];
			if (next.role === "tool") {
				group.push(next);
				collectPendingIds(next, i, pendingToolCalls, pendingApprovals, lastResultIndexByToolCallId);
				i++;
				continue;
			}
			if (next.role === "assistant" && (pendingToolCalls.size > 0 || pendingApprovals.size > 0)) {
				group.push(next);
				collectPendingIds(next, i, pendingToolCalls, pendingApprovals, lastResultIndexByToolCallId);
				i++;
				continue;
			}
			break;
		}
		exchanges.push({
			kind: "tool-exchange",
			messages: group,
			startIndex,
			endIndex: i
		});
	}
	return exchanges;
}
/**
* Splits `messages` into `{ system, custom, older, recent }` without breaking
* tool-call/tool-result or approval exchanges.
*/
function splitMessages(options) {
	const { messages, keepCurrentTurn = true } = options;
	const exchanges = groupMessageExchanges(messages);
	const system = [];
	const custom = [];
	let cursor = 0;
	while (cursor < exchanges.length && exchanges[cursor].kind === "system") {
		system.push(...exchanges[cursor].messages);
		cursor++;
	}
	while (cursor < exchanges.length && exchanges[cursor].kind === "custom") {
		custom.push(...exchanges[cursor].messages);
		cursor++;
	}
	const conversation = exchanges.slice(cursor);
	if (conversation.length === 0) return {
		system,
		custom,
		older: [],
		recent: []
	};
	let recentStart = conversation.length;
	if (options.maxRecentTokens !== void 0) {
		const maxTokens = Math.max(0, options.maxRecentTokens);
		const maxExchanges = options.keepRecentExchanges !== void 0 ? Math.max(0, Math.floor(options.keepRecentExchanges)) : conversation.length;
		let keptExchanges = 0;
		const candidateRecent = [];
		for (let i = conversation.length - 1; i >= 0; i--) {
			if (keptExchanges >= maxExchanges) break;
			const nextSlice = [...conversation[i].messages, ...candidateRecent];
			if (options.countTokens(nextSlice) > maxTokens) break;
			candidateRecent.unshift(...conversation[i].messages);
			keptExchanges++;
			recentStart = i;
		}
	} else {
		const keepCount = Math.max(0, Math.floor(options.keepRecentExchanges));
		recentStart = Math.max(0, conversation.length - keepCount);
	}
	if (keepCurrentTurn) {
		let currentTurnStart = -1;
		for (let i = conversation.length - 1; i >= 0; i--) {
			const exchange = conversation[i];
			if (exchange.kind === "user" && !isSummaryMessage(exchange.messages[0])) {
				currentTurnStart = i;
				break;
			}
		}
		if (currentTurnStart !== -1) recentStart = Math.min(recentStart, currentTurnStart);
	}
	return {
		system,
		custom,
		older: conversation.slice(0, recentStart).flatMap((exchange) => exchange.messages),
		recent: conversation.slice(recentStart).flatMap((exchange) => exchange.messages)
	};
}
// src/messages/map-tool-results.ts
function hasToolResultPart(message) {
	return (message.role === "tool" || message.role === "assistant") && Array.isArray(message.content) && message.content.some((part) => part.type === "tool-result");
}
/**
* Transforms `tool-result` outputs in `messages` without deleting tool
* exchanges — useful for truncating oversized outputs or swapping them for
* external storage references.
*
* Returning `undefined` from `transform` leaves that part untouched. Messages
* with no modified parts are returned by their original reference.
*/
function mapToolResults(messages, transform) {
	const exchanges = groupMessageExchanges(messages);
	const toolExchangeOrdinals = [];
	const messageIndexToToolOrdinal = /* @__PURE__ */ new Map();
	for (const exchange of exchanges) if (exchange.messages.some(hasToolResultPart)) {
		const ordinal = toolExchangeOrdinals.length;
		toolExchangeOrdinals.push(ordinal);
		for (let idx = exchange.startIndex; idx < exchange.endIndex; idx++) messageIndexToToolOrdinal.set(idx, ordinal);
	}
	const totalToolExchanges = toolExchangeOrdinals.length;
	return messages.map((message, messageIndex) => {
		if (message.role !== "tool" && message.role !== "assistant" || !Array.isArray(message.content)) return message;
		const toolOrdinal = messageIndexToToolOrdinal.get(messageIndex);
		if (toolOrdinal === void 0) return message;
		const exchangesFromEnd = totalToolExchanges - 1 - toolOrdinal;
		let changed = false;
		const nextContent = message.content.map((part, partIndex) => {
			if (part.type !== "tool-result") return part;
			const nextOutput = transform({
				toolName: part.toolName,
				toolCallId: part.toolCallId,
				output: part.output,
				role: message.role,
				messageIndex,
				partIndex,
				exchangesFromEnd
			});
			if (nextOutput === void 0 || nextOutput === part.output) return part;
			changed = true;
			return {
				...part,
				output: nextOutput
			};
		});
		if (!changed) return message;
		return {
			...message,
			content: nextContent
		};
	});
}
// src/messages/token-usage.ts
/**
* Creates a composable token usage aggregator that stores actual
* provider-reported input and output token consumption for each request and
* exposes per-request `records`, the latest request (`last`), and cumulative
* `totals`.
*/
function tokenUsage(options = {}) {
	const records = options.snapshot ? options.snapshot.records.map((r) => ({ ...r })) : [];
	const record = (usage, meta) => {
		const inputTokens = usage.inputTokens ?? 0;
		const outputTokens = usage.outputTokens ?? 0;
		const totalTokens = usage.totalTokens ?? inputTokens + outputTokens;
		const cachedInputTokens = usage.inputTokenDetails?.cacheReadTokens;
		const cacheWriteTokens = usage.inputTokenDetails?.cacheWriteTokens;
		const reasoningTokens = usage.outputTokenDetails?.reasoningTokens;
		const entry = {
			inputTokens,
			outputTokens,
			totalTokens,
			...cachedInputTokens !== void 0 ? { cachedInputTokens } : {},
			...cacheWriteTokens !== void 0 ? { cacheWriteTokens } : {},
			...reasoningTokens !== void 0 ? { reasoningTokens } : {},
			...meta?.stepNumber !== void 0 ? { stepNumber: meta.stepNumber } : {},
			...meta?.label !== void 0 ? { label: meta.label } : {}
		};
		records.push(entry);
		return entry;
	};
	const onStepEnd = (event) => {
		record(event.usage, event.stepNumber !== void 0 ? { stepNumber: event.stepNumber } : void 0);
	};
	const reset = () => {
		records.length = 0;
	};
	const toJSON = () => ({ records: records.map((r) => ({ ...r })) });
	return {
		record,
		onStepEnd,
		get last() {
			return records.at(-1);
		},
		get records() {
			return records;
		},
		get totals() {
			let inputTokens = 0;
			let outputTokens = 0;
			let totalTokens = 0;
			let cachedInputTokens = 0;
			let cacheWriteTokens = 0;
			let reasoningTokens = 0;
			for (const r of records) {
				inputTokens += r.inputTokens;
				outputTokens += r.outputTokens;
				totalTokens += r.totalTokens;
				cachedInputTokens += r.cachedInputTokens ?? 0;
				cacheWriteTokens += r.cacheWriteTokens ?? 0;
				reasoningTokens += r.reasoningTokens ?? 0;
			}
			return {
				inputTokens,
				outputTokens,
				totalTokens,
				cachedInputTokens,
				cacheWriteTokens,
				reasoningTokens
			};
		},
		reset,
		toJSON
	};
}
// src/messages/validate-model-messages.ts
function areValuesEqual(a, b, seen = /* @__PURE__ */ new WeakMap()) {
	if (a === b || Number.isNaN(a) && Number.isNaN(b)) return true;
	if (a == null || b == null || typeof a !== "object" || typeof b !== "object") return false;
	if (Array.isArray(a) || Array.isArray(b)) {
		if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
		let seenForA = seen.get(a);
		if (seenForA?.has(b)) return true;
		if (!seenForA) {
			seenForA = /* @__PURE__ */ new Set();
			seen.set(a, seenForA);
		}
		seenForA.add(b);
		for (let i = 0; i < a.length; i++) if (!areValuesEqual(a[i], b[i], seen)) return false;
		return true;
	}
	if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
	if (a instanceof Date && b instanceof Date) return Object.is(a.getTime(), b.getTime());
	if (a instanceof RegExp && b instanceof RegExp) return a.source === b.source && a.flags === b.flags;
	let seenForA = seen.get(a);
	if (seenForA?.has(b)) return true;
	if (!seenForA) {
		seenForA = /* @__PURE__ */ new Set();
		seen.set(a, seenForA);
	}
	seenForA.add(b);
	const recordA = a;
	const recordB = b;
	const keysA = Object.keys(recordA);
	const keysB = Object.keys(recordB);
	if (keysA.length !== keysB.length) return false;
	for (const key of keysA) if (!Object.prototype.hasOwnProperty.call(recordB, key) || !areValuesEqual(recordA[key], recordB[key], seen)) return false;
	return true;
}
const VALID_USER_PART_TYPES = /* @__PURE__ */ new Set([
	"text",
	"image",
	"file"
]);
const VALID_ASSISTANT_PART_TYPES = /* @__PURE__ */ new Set([
	"text",
	"custom",
	"file",
	"reasoning",
	"reasoning-file",
	"tool-call",
	"tool-result",
	"tool-approval-request"
]);
const VALID_TOOL_PART_TYPES = /* @__PURE__ */ new Set(["tool-result", "tool-approval-response"]);
const VALID_TOOL_OUTPUT_TYPES = /* @__PURE__ */ new Set([
	"text",
	"json",
	"execution-denied",
	"error-text",
	"error-json",
	"content"
]);
function validatePartShape(role, part, messageIndex, partIndex, issues) {
	if (!isRecord(part) || typeof part.type !== "string") {
		issues.push({
			code: "invalid-schema",
			message: `Message at index ${messageIndex} part ${partIndex} must be an object with a string "type".`,
			messageIndex,
			partIndex
		});
		return false;
	}
	if (!(role === "user" ? VALID_USER_PART_TYPES : role === "assistant" ? VALID_ASSISTANT_PART_TYPES : VALID_TOOL_PART_TYPES).has(part.type)) {
		issues.push({
			code: "invalid-schema",
			message: `Part type "${part.type}" is not valid in a "${role}" message.`,
			messageIndex,
			partIndex
		});
		return false;
	}
	switch (part.type) {
		case "text":
		case "reasoning":
			if (typeof part.text !== "string") {
				issues.push({
					code: "invalid-schema",
					message: `"${part.type}" part must have a string "text" field.`,
					messageIndex,
					partIndex
				});
				return false;
			}
			break;
		case "custom":
			if (typeof part.kind !== "string" || part.kind.length === 0) {
				issues.push({
					code: "invalid-schema",
					message: "\"custom\" part must have a non-empty string \"kind\" field.",
					messageIndex,
					partIndex
				});
				return false;
			}
			break;
		case "file":
		case "reasoning-file":
			if (part.data === void 0 || typeof part.mediaType !== "string") {
				issues.push({
					code: "invalid-schema",
					message: `"${part.type}" part must have "data" and a string "mediaType".`,
					messageIndex,
					partIndex
				});
				return false;
			}
			break;
		case "image":
			if (part.image === void 0) {
				issues.push({
					code: "invalid-schema",
					message: "\"image\" part must have an \"image\" field.",
					messageIndex,
					partIndex
				});
				return false;
			}
			break;
		case "tool-call":
			if (typeof part.toolCallId !== "string" || part.toolCallId.length === 0 || typeof part.toolName !== "string" || part.toolName.length === 0) {
				issues.push({
					code: "invalid-schema",
					message: "\"tool-call\" part must have non-empty string \"toolCallId\" and \"toolName\".",
					messageIndex,
					partIndex
				});
				return false;
			}
			break;
		case "tool-result":
			if (typeof part.toolCallId !== "string" || part.toolCallId.length === 0 || typeof part.toolName !== "string" || part.toolName.length === 0 || !isRecord(part.output) || typeof part.output.type !== "string" || !VALID_TOOL_OUTPUT_TYPES.has(part.output.type)) {
				issues.push({
					code: "invalid-schema",
					message: "\"tool-result\" part must have non-empty \"toolCallId\", \"toolName\", and a valid \"output\" object.",
					messageIndex,
					partIndex
				});
				return false;
			}
			break;
		case "tool-approval-request":
			if (typeof part.approvalId !== "string" || part.approvalId.length === 0 || typeof part.toolCallId !== "string" || part.toolCallId.length === 0) {
				issues.push({
					code: "invalid-schema",
					message: "\"tool-approval-request\" part must have non-empty \"approvalId\" and \"toolCallId\".",
					messageIndex,
					partIndex
				});
				return false;
			}
			break;
		case "tool-approval-response": if (typeof part.approvalId !== "string" || part.approvalId.length === 0 || typeof part.approved !== "boolean") {
			issues.push({
				code: "invalid-schema",
				message: "\"tool-approval-response\" part must have a non-empty \"approvalId\" and boolean \"approved\".",
				messageIndex,
				partIndex
			});
			return false;
		}
	}
	return true;
}
function collectPendingClientToolCalls(messages) {
	const pending = /* @__PURE__ */ new Map();
	if (!Array.isArray(messages)) return pending;
	for (const message of messages) {
		if (!isRecord(message) || !Array.isArray(message.content)) continue;
		for (const part of message.content) {
			if (!isRecord(part)) continue;
			if (part.type === "tool-call" && !part.providerExecuted && typeof part.toolCallId === "string" && typeof part.toolName === "string") pending.set(part.toolCallId, {
				toolName: part.toolName,
				input: part.input
			});
			else if (part.type === "tool-result" && typeof part.toolCallId === "string") pending.delete(part.toolCallId);
		}
	}
	return pending;
}
/**
* Validates that a `ModelMessage[]` history is structurally sound and obeys
* tool-call/result pairing, approval pairing, and pending-call preservation.
*
* Returns a discriminated union with structured `issues` instead of throwing.
*/
function validateModelMessages(options) {
	const { messages, previousMessages, allowSystemMessages = true, allowTrailingPendingToolCalls = true } = options;
	const issues = [];
	if (!Array.isArray(messages)) return {
		valid: false,
		issues: [{
			code: "invalid-schema",
			message: "messages must be an array."
		}]
	};
	if (Array.isArray(previousMessages) && previousMessages.length > 0 && messages.length === 0) issues.push({
		code: "empty-history",
		message: "Rewritten history cannot be empty when the previous history was non-empty."
	});
	const calls = /* @__PURE__ */ new Map();
	const resolvedResults = /* @__PURE__ */ new Set();
	const pendingCalls = /* @__PURE__ */ new Map();
	const approvalRequests = /* @__PURE__ */ new Map();
	const approvalResponses = /* @__PURE__ */ new Set();
	for (let messageIndex = 0; messageIndex < messages.length; messageIndex++) {
		const message = messages[messageIndex];
		if (!isRecord(message) || typeof message.role !== "string") {
			issues.push({
				code: "invalid-schema",
				message: `Message at index ${messageIndex} must be an object with a string "role".`,
				messageIndex
			});
			continue;
		}
		const role = message.role;
		if (role !== "system" && role !== "user" && role !== "assistant" && role !== "tool") {
			issues.push({
				code: "invalid-schema",
				message: `Unsupported message role "${role}" at index ${messageIndex}.`,
				messageIndex
			});
			continue;
		}
		if (role === "system") {
			if (!allowSystemMessages) issues.push({
				code: "system-message-disallowed",
				message: `System message at index ${messageIndex} is not allowed when allowSystemMessages is false.`,
				messageIndex
			});
			if (typeof message.content !== "string") issues.push({
				code: "invalid-schema",
				message: `System message at index ${messageIndex} must have string content.`,
				messageIndex
			});
			if (pendingCalls.size > 0) {
				for (const [toolCallId] of pendingCalls) issues.push({
					code: "missing-tool-result",
					message: `Tool call "${toolCallId}" has no tool result before system message at index ${messageIndex}.`,
					messageIndex,
					toolCallId
				});
				pendingCalls.clear();
			}
			continue;
		}
		if (role === "user") {
			if (pendingCalls.size > 0) {
				for (const [toolCallId] of pendingCalls) issues.push({
					code: "missing-tool-result",
					message: `Tool call "${toolCallId}" has no tool result before user message at index ${messageIndex}.`,
					messageIndex,
					toolCallId
				});
				pendingCalls.clear();
			}
			if (typeof message.content === "string") continue;
			if (!Array.isArray(message.content)) {
				issues.push({
					code: "invalid-schema",
					message: `User message at index ${messageIndex} must have string or array content.`,
					messageIndex
				});
				continue;
			}
			if (message.content.length === 0) {
				issues.push({
					code: "empty-message",
					message: `User message at index ${messageIndex} has empty content.`,
					messageIndex
				});
				continue;
			}
			for (let partIndex = 0; partIndex < message.content.length; partIndex++) validatePartShape("user", message.content[partIndex], messageIndex, partIndex, issues);
			continue;
		}
		if (role === "assistant") {
			if (typeof message.content === "string") continue;
			if (!Array.isArray(message.content)) {
				issues.push({
					code: "invalid-schema",
					message: `Assistant message at index ${messageIndex} must have string or array content.`,
					messageIndex
				});
				continue;
			}
			if (message.content.length === 0) {
				issues.push({
					code: "empty-message",
					message: `Assistant message at index ${messageIndex} has empty content.`,
					messageIndex
				});
				continue;
			}
			for (let partIndex = 0; partIndex < message.content.length; partIndex++) {
				const part = message.content[partIndex];
				if (!validatePartShape("assistant", part, messageIndex, partIndex, issues)) continue;
				if (part.type === "tool-call") {
					if (pendingCalls.has(part.toolCallId)) {
						issues.push({
							code: "duplicate-tool-call",
							message: `Duplicate unresolved tool call "${part.toolCallId}" at message index ${messageIndex}.`,
							messageIndex,
							partIndex,
							toolCallId: part.toolCallId
						});
						continue;
					}
					resolvedResults.delete(part.toolCallId);
					calls.set(part.toolCallId, {
						toolName: part.toolName,
						providerExecuted: part.providerExecuted === true,
						messageIndex
					});
					if (!part.providerExecuted) pendingCalls.set(part.toolCallId, {
						toolName: part.toolName,
						input: part.input,
						messageIndex
					});
				} else if (part.type === "tool-result") {
					const call = calls.get(part.toolCallId);
					if (call == null) {
						issues.push({
							code: "orphaned-tool-result",
							message: `Tool result "${part.toolCallId}" at message index ${messageIndex} has no matching preceding tool call.`,
							messageIndex,
							partIndex,
							toolCallId: part.toolCallId
						});
						continue;
					}
					if (call.toolName !== part.toolName) issues.push({
						code: "tool-name-mismatch",
						message: `Tool result "${part.toolCallId}" has toolName "${part.toolName}" but call had "${call.toolName}".`,
						messageIndex,
						partIndex,
						toolCallId: part.toolCallId
					});
					if (!call.providerExecuted) issues.push({
						code: "orphaned-tool-result",
						message: `Client-executed tool call "${part.toolCallId}" must receive its tool result in a "tool" message, not an "assistant" message.`,
						messageIndex,
						partIndex,
						toolCallId: part.toolCallId
					});
					if (resolvedResults.has(part.toolCallId)) issues.push({
						code: "duplicate-tool-result",
						message: `Duplicate tool result for "${part.toolCallId}" at message index ${messageIndex}.`,
						messageIndex,
						partIndex,
						toolCallId: part.toolCallId
					});
					resolvedResults.add(part.toolCallId);
					pendingCalls.delete(part.toolCallId);
				} else if (part.type === "tool-approval-request") {
					if (!calls.has(part.toolCallId)) issues.push({
						code: "orphaned-approval-request",
						message: `Tool approval request "${part.approvalId}" references unknown tool call "${part.toolCallId}".`,
						messageIndex,
						partIndex,
						toolCallId: part.toolCallId,
						approvalId: part.approvalId
					});
					else {
						approvalResponses.delete(part.approvalId);
						approvalRequests.set(part.approvalId, part.toolCallId);
					}
				}
			}
			continue;
		}
		if (!Array.isArray(message.content)) {
			issues.push({
				code: "invalid-schema",
				message: `Tool message at index ${messageIndex} must have array content.`,
				messageIndex
			});
			continue;
		}
		if (message.content.length === 0) {
			issues.push({
				code: "empty-message",
				message: `Tool message at index ${messageIndex} has empty content.`,
				messageIndex
			});
			continue;
		}
		for (let partIndex = 0; partIndex < message.content.length; partIndex++) {
			const part = message.content[partIndex];
			if (!validatePartShape("tool", part, messageIndex, partIndex, issues)) continue;
			if (part.type === "tool-result") {
				const call = calls.get(part.toolCallId);
				if (call == null) {
					issues.push({
						code: "orphaned-tool-result",
						message: `Tool result "${part.toolCallId}" at message index ${messageIndex} has no matching preceding tool call.`,
						messageIndex,
						partIndex,
						toolCallId: part.toolCallId
					});
					continue;
				}
				if (call.toolName !== part.toolName) issues.push({
					code: "tool-name-mismatch",
					message: `Tool result "${part.toolCallId}" has toolName "${part.toolName}" but call had "${call.toolName}".`,
					messageIndex,
					partIndex,
					toolCallId: part.toolCallId
				});
				if (resolvedResults.has(part.toolCallId)) issues.push({
					code: "duplicate-tool-result",
					message: `Duplicate tool result for "${part.toolCallId}" at message index ${messageIndex}.`,
					messageIndex,
					partIndex,
					toolCallId: part.toolCallId
				});
				resolvedResults.add(part.toolCallId);
				pendingCalls.delete(part.toolCallId);
			} else if (part.type === "tool-approval-response") {
				if (!approvalRequests.has(part.approvalId) && !part.providerExecuted) {
					issues.push({
						code: "orphaned-approval-response",
						message: `Tool approval response "${part.approvalId}" at message index ${messageIndex} has no matching approval request.`,
						messageIndex,
						partIndex,
						approvalId: part.approvalId
					});
					continue;
				}
				if (approvalResponses.has(part.approvalId)) {
					issues.push({
						code: "duplicate-approval-response",
						message: `Duplicate tool approval response for "${part.approvalId}" at message index ${messageIndex}.`,
						messageIndex,
						partIndex,
						approvalId: part.approvalId
					});
					continue;
				}
				approvalResponses.add(part.approvalId);
			}
		}
	}
	if (!allowTrailingPendingToolCalls && pendingCalls.size > 0) for (const [toolCallId, info] of pendingCalls) issues.push({
		code: "missing-tool-result",
		message: `Trailing tool call "${toolCallId}" at message index ${info.messageIndex} has no matching tool result.`,
		messageIndex: info.messageIndex,
		toolCallId
	});
	if (previousMessages !== void 0) {
		const previousPending = collectPendingClientToolCalls(previousMessages);
		for (const [toolCallId, prev] of previousPending) {
			const current = pendingCalls.get(toolCallId);
			if (current === void 0 || current.toolName !== prev.toolName || !areValuesEqual(current.input, prev.input)) issues.push({
				code: "pending-tool-call-changed",
				message: current === void 0 ? `Pending tool call "${toolCallId}" from previous history must remain pending after rewriting.` : `Pending tool call "${toolCallId}" from previous history was modified during rewriting.`,
				...current !== void 0 ? { messageIndex: current.messageIndex } : {},
				toolCallId
			});
		}
		for (const [toolCallId, current] of pendingCalls) if (!previousPending.has(toolCallId)) issues.push({
			code: "pending-tool-call-changed",
			message: `Tool call "${toolCallId}" became pending after rewriting history.`,
			messageIndex: current.messageIndex,
			toolCallId
		});
	}
	if (issues.length > 0) return {
		valid: false,
		issues
	};
	return {
		valid: true,
		messages: [...messages],
		issues: []
	};
}
// src/middleware/default-embedding-settings-middleware.ts
/**
* Applies default settings for an embedding model.
*/
function defaultEmbeddingSettingsMiddleware({ settings }) {
	return {
		specificationVersion: "v4",
		transformParams: async ({ params }) => {
			return mergeObjects(settings, params);
		}
	};
}
// src/middleware/default-instructions-middleware.ts
/**
* Applies default instructions to a language model when a call does not
* already contain a system message.
*/
function defaultInstructionsMiddleware({ instructions }) {
	const defaultSystemMessages = typeof instructions === "string" ? [{
		role: "system",
		content: instructions
	}] : asArray(instructions).map((message) => ({
		role: "system",
		content: message.content,
		providerOptions: message.providerOptions
	}));
	return {
		specificationVersion: "v4",
		transformParams: async ({ params }) => {
			if (defaultSystemMessages.length === 0 || params.prompt.some((message) => message.role === "system")) return params;
			return {
				...params,
				prompt: [...defaultSystemMessages, ...params.prompt]
			};
		}
	};
}
// src/middleware/default-settings-middleware.ts
/**
* Applies default settings for a language model.
*/
function defaultSettingsMiddleware({ settings }) {
	return {
		specificationVersion: "v4",
		transformParams: async ({ params }) => {
			return mergeObjects(settings, params);
		}
	};
}
// src/middleware/extract-json-middleware.ts
/**
* Default transform function that strips markdown code fences from text.
*/
function defaultTransform(text) {
	return text.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "").trim();
}
function stripMarkdownCodeFenceSuffix(text) {
	return text.replace(/\n?```\s*$/, "").trimEnd();
}
function getPotentialSuffixStart(text) {
	let index = text.length;
	while (index > 0 && /\s/.test(text[index - 1])) index--;
	let backtickCount = 0;
	while (index > 0 && backtickCount < 3 && text[index - 1] === "`") {
		index--;
		backtickCount++;
	}
	if (backtickCount > 0) while (index > 0 && /\s/.test(text[index - 1])) index--;
	return index;
}
/**
* Middleware that extracts JSON from text content by stripping
* markdown code fences and other formatting.
*
* This is useful when using Output.object() with models that wrap
* JSON responses in markdown code blocks.
*
* @param options - Configuration options for the middleware.
* @param options.transform - Custom transform function. If provided, this will be
* used instead of the default markdown fence stripping.
*/
function extractJsonMiddleware(options) {
	const transform = options?.transform ?? defaultTransform;
	const hasCustomTransform = options?.transform !== void 0;
	return {
		specificationVersion: "v4",
		wrapGenerate: async ({ doGenerate }) => {
			const { content, structuredOutputText, ...rest } = await doGenerate();
			const transformedContent = [];
			for (const part of content) {
				if (part.type !== "text") {
					transformedContent.push(part);
					continue;
				}
				transformedContent.push({
					...part,
					text: transform(part.text)
				});
			}
			return {
				content: transformedContent,
				...rest,
				...structuredOutputText != null && { structuredOutputText: transform(structuredOutputText) }
			};
		},
		wrapStream: async ({ doStream }) => {
			const { stream, ...rest } = await doStream();
			const textBlocks = createIdMap();
			return {
				stream: stream.pipeThrough(new TransformStream({ transform: (chunk, controller) => {
					if (chunk.type === "text-start") {
						textBlocks[chunk.id] = {
							startEvent: chunk,
							phase: hasCustomTransform ? "buffering" : "prefix",
							buffer: "",
							prefixStripped: false
						};
						return;
					}
					if (chunk.type === "text-delta") {
						const block = textBlocks[chunk.id];
						if (!block) {
							controller.enqueue(chunk);
							return;
						}
						block.buffer += chunk.delta;
						if (block.phase === "buffering") return;
						if (block.phase === "prefix") {
							if (block.buffer.length > 0 && !block.buffer.startsWith("`")) {
								block.phase = "streaming";
								controller.enqueue(block.startEvent);
							} else if (block.buffer.startsWith("```")) {
								if (block.buffer.includes("\n")) {
									const prefixMatch = block.buffer.match(/^```(?:json)?\s*\n/);
									if (prefixMatch) {
										block.buffer = block.buffer.slice(prefixMatch[0].length);
										block.prefixStripped = true;
										block.phase = "streaming";
										controller.enqueue(block.startEvent);
									} else {
										block.phase = "streaming";
										controller.enqueue(block.startEvent);
									}
								}
							} else if (block.buffer.length >= 3 && !block.buffer.startsWith("```")) {
								block.phase = "streaming";
								controller.enqueue(block.startEvent);
							}
						}
						if (block.phase === "streaming") {
							const potentialSuffixStart = getPotentialSuffixStart(block.buffer);
							const toStream = block.buffer.slice(0, potentialSuffixStart);
							block.buffer = block.buffer.slice(potentialSuffixStart);
							if (toStream.length === 0) return;
							controller.enqueue({
								type: "text-delta",
								id: chunk.id,
								delta: toStream
							});
						}
						return;
					}
					if (chunk.type === "text-end") {
						const block = textBlocks[chunk.id];
						if (block) {
							if (block.phase === "prefix" || block.phase === "buffering") controller.enqueue(block.startEvent);
							let remaining = block.buffer;
							if (block.phase === "buffering") remaining = transform(remaining);
							else if (block.prefixStripped) remaining = stripMarkdownCodeFenceSuffix(remaining);
							else if (block.phase === "prefix") remaining = transform(remaining);
							else remaining = stripMarkdownCodeFenceSuffix(remaining);
							if (remaining.length > 0) controller.enqueue({
								type: "text-delta",
								id: chunk.id,
								delta: remaining
							});
							controller.enqueue(chunk);
							delete textBlocks[chunk.id];
							return;
						}
					}
					controller.enqueue(chunk);
				} })),
				...rest
			};
		}
	};
}
// src/util/get-potential-start-index.ts
/**
* Finds the potential starting index where searchedText could begin in text.
*
* This function checks for both complete and partial matches:
* - If searchedText is found as a complete substring, returns the index of the first occurrence.
* - If the end of text matches the beginning of searchedText (partial match),
*   returns the index where that partial match starts.
*
* @param text - The text to search within.
* @param searchedText - The text to search for.
* @returns The starting index of the match (complete or partial), or null if
*          searchedText is empty or no match is found.
*/
function getPotentialStartIndex(text, searchedText) {
	if (searchedText.length === 0) return null;
	const directIndex = text.indexOf(searchedText);
	if (directIndex !== -1) return directIndex;
	const start = Math.max(0, text.length - searchedText.length + 1);
	for (let i = start; i < text.length; i++) {
		const suffix = text.substring(i);
		if (searchedText.startsWith(suffix)) return i;
	}
	return null;
}
// src/middleware/extract-reasoning-middleware.ts
/**
* Extracts a delimited reasoning section from the generated text and exposes it
* as a `reasoning` property on the result.
*
* @param tagName - An XML tag name (without angle brackets), or literal opening
* and closing delimiters for formats such as Gemma's thought channel.
* @param separator - The separator to use between reasoning and text sections.
* @param startWithReasoning - Whether to start with reasoning tokens.
*/
function extractReasoningMiddleware({ tagName, separator = "\n", startWithReasoning = false }) {
	const openingTag = typeof tagName === "string" ? `<${tagName}>` : tagName.opening;
	const closingTag = typeof tagName === "string" ? `</${tagName}>` : tagName.closing;
	if (openingTag.length === 0 || closingTag.length === 0) throw new InvalidArgumentError({
		parameter: "tagName",
		value: tagName,
		message: "Reasoning delimiters must not be empty."
	});
	const escapedOpeningTag = openingTag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const escapedClosingTag = closingTag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	function extractReasoning(input) {
		const text = startWithReasoning ? openingTag + input : input;
		const regexp = new RegExp(`${escapedOpeningTag}(.*?)${escapedClosingTag}`, "gs");
		const matches = Array.from(text.matchAll(regexp));
		if (!matches.length) return {
			text: input,
			reasoning: void 0
		};
		const reasoning = matches.map((match) => match[1]).join(separator);
		let textWithoutReasoning = text;
		for (let i = matches.length - 1; i >= 0; i--) {
			const match = matches[i];
			const beforeMatch = textWithoutReasoning.slice(0, match.index);
			const afterMatch = textWithoutReasoning.slice(match.index + match[0].length);
			textWithoutReasoning = beforeMatch + (beforeMatch.length > 0 && afterMatch.length > 0 ? separator : "") + afterMatch;
		}
		return {
			text: textWithoutReasoning,
			reasoning
		};
	}
	return {
		specificationVersion: "v4",
		wrapGenerate: async ({ doGenerate }) => {
			const { content, structuredOutputText, ...rest } = await doGenerate();
			const transformedContent = [];
			for (const part of content) {
				if (part.type !== "text") {
					transformedContent.push(part);
					continue;
				}
				const { text, reasoning } = extractReasoning(part.text);
				if (reasoning === void 0) {
					transformedContent.push(part);
					continue;
				}
				transformedContent.push({
					type: "reasoning",
					text: reasoning
				});
				transformedContent.push({
					type: "text",
					text
				});
			}
			return {
				content: transformedContent,
				...rest,
				...structuredOutputText != null && { structuredOutputText: extractReasoning(structuredOutputText).text }
			};
		},
		wrapStream: async ({ doStream }) => {
			const { stream, ...rest } = await doStream();
			const reasoningExtractions = createIdMap();
			let reasoningIdCounter = 0;
			const delayedTextStarts = createIdMap();
			return {
				stream: stream.pipeThrough(new TransformStream({ transform: (chunk, controller) => {
					if (chunk.type === "text-start") {
						delayedTextStarts[chunk.id] = chunk;
						return;
					}
					if (chunk.type !== "text-delta" && chunk.type !== "text-end") {
						controller.enqueue(chunk);
						return;
					}
					if (chunk.type === "text-delta" && reasoningExtractions[chunk.id] == null) reasoningExtractions[chunk.id] = {
						isFirstReasoning: true,
						isFirstText: true,
						afterSwitch: false,
						isReasoning: startWithReasoning,
						buffer: "",
						reasoningId: void 0,
						textId: chunk.id
					};
					const activeExtraction = reasoningExtractions[chunk.id];
					if (activeExtraction == null) {
						if (delayedTextStarts[chunk.id] != null) {
							controller.enqueue(delayedTextStarts[chunk.id]);
							delete delayedTextStarts[chunk.id];
						}
						controller.enqueue(chunk);
						return;
					}
					function getReasoningId() {
						return activeExtraction.reasoningId ??= `reasoning-${reasoningIdCounter++}`;
					}
					function publish(text) {
						if (text.length > 0) {
							const prefix = activeExtraction.afterSwitch && (activeExtraction.isReasoning ? !activeExtraction.isFirstReasoning : !activeExtraction.isFirstText) ? separator : "";
							if (activeExtraction.isReasoning && (activeExtraction.afterSwitch || activeExtraction.isFirstReasoning)) controller.enqueue({
								type: "reasoning-start",
								id: getReasoningId()
							});
							if (activeExtraction.isReasoning) controller.enqueue({
								type: "reasoning-delta",
								delta: prefix + text,
								id: getReasoningId()
							});
							else {
								if (delayedTextStarts[activeExtraction.textId] != null) {
									controller.enqueue(delayedTextStarts[activeExtraction.textId]);
									delete delayedTextStarts[activeExtraction.textId];
								}
								controller.enqueue({
									type: "text-delta",
									delta: prefix + text,
									id: activeExtraction.textId
								});
							}
							activeExtraction.afterSwitch = false;
							if (activeExtraction.isReasoning) activeExtraction.isFirstReasoning = false;
							else activeExtraction.isFirstText = false;
						}
					}
					if (chunk.type === "text-end") {
						publish(activeExtraction.buffer);
						activeExtraction.buffer = "";
						if (delayedTextStarts[chunk.id] != null) {
							controller.enqueue(delayedTextStarts[chunk.id]);
							delete delayedTextStarts[chunk.id];
						}
						controller.enqueue(chunk);
						return;
					}
					activeExtraction.buffer += chunk.delta;
					do {
						const nextTag = activeExtraction.isReasoning ? closingTag : openingTag;
						const startIndex = getPotentialStartIndex(activeExtraction.buffer, nextTag);
						if (startIndex == null) {
							publish(activeExtraction.buffer);
							activeExtraction.buffer = "";
							break;
						}
						publish(activeExtraction.buffer.slice(0, startIndex));
						if (startIndex + nextTag.length <= activeExtraction.buffer.length) {
							activeExtraction.buffer = activeExtraction.buffer.slice(startIndex + nextTag.length);
							if (activeExtraction.isReasoning) {
								if (activeExtraction.isFirstReasoning) controller.enqueue({
									type: "reasoning-start",
									id: getReasoningId()
								});
								controller.enqueue({
									type: "reasoning-end",
									id: getReasoningId()
								});
								activeExtraction.reasoningId = void 0;
							}
							activeExtraction.isReasoning = !activeExtraction.isReasoning;
							activeExtraction.afterSwitch = true;
						} else {
							activeExtraction.buffer = activeExtraction.buffer.slice(startIndex);
							break;
						}
					} while (true);
				} })),
				...rest
			};
		}
	};
}
// src/middleware/simulate-streaming-middleware.ts
/**
* Simulates streaming chunks with the response from a generate call.
*/
function simulateStreamingMiddleware() {
	return {
		specificationVersion: "v4",
		wrapStream: async ({ doGenerate }) => {
			const result = await doGenerate();
			let id = 0;
			return {
				stream: new ReadableStream({ start(controller) {
					controller.enqueue({
						type: "stream-start",
						warnings: result.warnings
					});
					controller.enqueue({
						type: "response-metadata",
						...result.response
					});
					for (const part of result.content) switch (part.type) {
						case "text":
							if (part.text.length > 0 || (part.citations?.length ?? 0) > 0) {
								controller.enqueue({
									type: "text-start",
									id: String(id),
									...part.providerMetadata != null ? { providerMetadata: part.providerMetadata } : {}
								});
								controller.enqueue({
									type: "text-delta",
									id: String(id),
									delta: part.text
								});
								controller.enqueue({
									type: "text-end",
									id: String(id),
									...part.citations != null ? { citations: part.citations } : {}
								});
								id++;
							}
							break;
						case "reasoning":
							controller.enqueue({
								type: "reasoning-start",
								id: String(id),
								providerMetadata: part.providerMetadata
							});
							controller.enqueue({
								type: "reasoning-delta",
								id: String(id),
								delta: part.text
							});
							controller.enqueue({
								type: "reasoning-end",
								id: String(id)
							});
							id++;
							break;
						default: controller.enqueue(part);
					}
					controller.enqueue({
						type: "finish",
						finishReason: result.finishReason,
						usage: result.usage,
						providerMetadata: result.providerMetadata
					});
					controller.close();
				} }),
				request: result.request,
				response: result.response
			};
		}
	};
}
// src/middleware/add-tool-input-examples-middleware.ts
function defaultFormatExample(example) {
	return JSON.stringify(example.input);
}
/**
* Middleware that appends input examples to tool descriptions.
*
* This is useful for providers that don't natively support the `inputExamples`
* property. The middleware serializes examples into the tool's description text.
*
* @param options - Configuration options for the middleware.
* @param options.prefix - A prefix to prepend before the examples. Default: 'Input Examples:'
* @param options.format - Optional custom formatter for each example.
*   Receives the example object and its index. Default: JSON.stringify(example.input)
* @param options.remove - Whether to remove the inputExamples property
*   after adding them to the description. Default: true
*
* @example
* ```ts
* import { wrapLanguageModel, addToolInputExamplesMiddleware } from 'ai';
*
* const model = wrapLanguageModel({
*   model: yourModel,
*   middleware: addToolInputExamplesMiddleware(),
* });
* ```
*/
function addToolInputExamplesMiddleware({ prefix = "Input Examples:", format = defaultFormatExample, remove = true } = {}) {
	return {
		specificationVersion: "v4",
		transformParams: async ({ params }) => {
			if (!params.tools?.length) return params;
			const transformedTools = params.tools.map((tool) => {
				if (tool.type !== "function" || !tool.inputExamples?.length) return tool;
				const examplesSection = `${prefix}\n${tool.inputExamples.map((example, index) => format(example, index)).join("\n")}`;
				const toolDescription = tool.description ? `${tool.description}\n\n${examplesSection}` : examplesSection;
				return {
					...tool,
					description: toolDescription,
					inputExamples: remove ? void 0 : tool.inputExamples
				};
			});
			return {
				...params,
				tools: transformedTools
			};
		}
	};
}
// src/middleware/wrap-language-model.ts
/**
* Wraps a LanguageModelV4 instance with middleware functionality.
* This function allows you to apply middleware to transform parameters,
* wrap generate operations, and wrap stream operations of a language model.
*
* @param options - Configuration options for wrapping the language model.
* @param options.model - The original LanguageModelV4 instance to be wrapped.
* @param options.middleware - The middleware to be applied to the language model. When multiple middlewares are provided, the first middleware will transform the input first, and the last middleware will be wrapped directly around the model.
* @param options.modelId - Optional custom model ID to override the original model's ID.
* @param options.providerId - Optional custom provider ID to override the original model's provider ID.
* @returns A new LanguageModelV4 instance with middleware applied.
*/
const wrapLanguageModel = ({ model: inputModel, middleware: middlewareArg, modelId, providerId }) => {
	const model = asLanguageModelV4(inputModel);
	return [...asArray(middlewareArg)].reverse().reduce((wrappedModel, middleware) => {
		return doWrap$2({
			model: wrappedModel,
			middleware,
			modelId,
			providerId
		});
	}, model);
};
const doWrap$2 = ({ model, middleware: { transformParams, wrapGenerate, wrapStream, overrideProvider, overrideModelId, overrideSupportedUrls }, modelId, providerId }) => {
	async function doTransform({ params, type }) {
		return transformParams ? await transformParams({
			params,
			type,
			model
		}) : params;
	}
	return {
		specificationVersion: "v4",
		provider: providerId ?? overrideProvider?.({ model }) ?? model.provider,
		modelId: modelId ?? overrideModelId?.({ model }) ?? model.modelId,
		supportedUrls: overrideSupportedUrls?.({ model }) ?? model.supportedUrls,
		async doGenerate(params) {
			const transformedParams = await doTransform({
				params,
				type: "generate"
			});
			const doGenerate = async () => await model.doGenerate(transformedParams);
			const doStream = async () => await model.doStream(transformedParams);
			return wrapGenerate ? await wrapGenerate({
				doGenerate,
				doStream,
				params: transformedParams,
				model
			}) : await doGenerate();
		},
		async doStream(params) {
			const transformedParams = await doTransform({
				params,
				type: "stream"
			});
			const doGenerate = async () => await model.doGenerate(transformedParams);
			const doStream = async () => await model.doStream(transformedParams);
			return wrapStream ? await wrapStream({
				doGenerate,
				doStream,
				params: transformedParams,
				model
			}) : await doStream();
		}
	};
};
// src/middleware/wrap-embedding-model.ts
/**
* Wraps an EmbeddingModelV4 instance with middleware functionality.
* This function allows you to apply middleware to transform parameters,
* wrap embed operations of an embedding model.
*
* @param options - Configuration options for wrapping the embedding model.
* @param options.model - The original EmbeddingModelV4 instance to be wrapped.
* @param options.middleware - The middleware to be applied to the embedding model. When multiple middlewares are provided, the first middleware will transform the input first, and the last middleware will be wrapped directly around the model.
* @param options.modelId - Optional custom model ID to override the original model's ID.
* @param options.providerId - Optional custom provider ID to override the original model's provider ID.
* @returns A new EmbeddingModelV4 instance with middleware applied.
*/
const wrapEmbeddingModel = ({ model: inputModel, middleware: middlewareArg, modelId, providerId }) => {
	const model = asEmbeddingModelV4(inputModel);
	return [...asArray(middlewareArg)].reverse().reduce((wrappedModel, middleware) => {
		return doWrap$1({
			model: wrappedModel,
			middleware,
			modelId,
			providerId
		});
	}, model);
};
const doWrap$1 = ({ model, middleware: { transformParams, wrapEmbed, overrideProvider, overrideModelId, overrideMaxEmbeddingsPerCall, overrideSupportsParallelCalls }, modelId, providerId }) => {
	async function doTransform({ params }) {
		return transformParams ? await transformParams({
			params,
			model
		}) : params;
	}
	return {
		specificationVersion: "v4",
		provider: providerId ?? overrideProvider?.({ model }) ?? model.provider,
		modelId: modelId ?? overrideModelId?.({ model }) ?? model.modelId,
		maxEmbeddingsPerCall: overrideMaxEmbeddingsPerCall?.({ model }) ?? model.maxEmbeddingsPerCall,
		[EXPERIMENTAL_EMBEDDING_MODEL_MAX_INPUT_BYTES_PER_CALL]: getEmbeddingModelMaxInputBytesPerCall(model),
		[EXPERIMENTAL_EMBEDDING_MODEL_PROVIDER_OPTIONS_TRANSFORMER]: getEmbeddingModelProviderOptionsTransformer(model),
		supportsParallelCalls: overrideSupportsParallelCalls?.({ model }) ?? model.supportsParallelCalls,
		async doEmbed(params) {
			const transformedParams = await doTransform({ params });
			const doEmbed = async () => await model.doEmbed(transformedParams);
			return wrapEmbed ? await wrapEmbed({
				doEmbed,
				params: transformedParams,
				model
			}) : await doEmbed();
		}
	};
};
// src/middleware/wrap-image-model.ts
/**
* Wraps an ImageModelV4 instance with middleware functionality.
* This function allows you to apply middleware to transform parameters
* and wrap generate operations of an image model.
*
* @param options - Configuration options for wrapping the image model.
* @param options.model - The original ImageModelV4 instance to be wrapped.
* @param options.middleware - The middleware to be applied to the image model. When multiple middlewares are provided, the first middleware will transform the input first, and the last middleware will be wrapped directly around the model.
* @param options.modelId - Optional custom model ID to override the original model's ID.
* @param options.providerId - Optional custom provider ID to override the original model's provider ID.
* @returns A new ImageModelV4 instance with middleware applied.
*/
const wrapImageModel = ({ model: inputModel, middleware: middlewareArg, modelId, providerId }) => {
	const model = asImageModelV4(inputModel);
	return [...asArray(middlewareArg)].reverse().reduce((wrappedModel, middleware) => {
		return doWrap({
			model: wrappedModel,
			middleware,
			modelId,
			providerId
		});
	}, model);
};
const doWrap = ({ model, middleware: { transformParams, wrapGenerate, overrideProvider, overrideModelId, overrideMaxImagesPerCall, overrideSupportsFileInputs, overrideSupportsMaskInputs }, modelId, providerId }) => {
	async function doTransform({ params }) {
		return transformParams ? await transformParams({
			params,
			model
		}) : params;
	}
	const maxImagesPerCallRaw = overrideMaxImagesPerCall?.({ model }) ?? model.maxImagesPerCall;
	const maxImagesPerCall = maxImagesPerCallRaw instanceof Function ? maxImagesPerCallRaw.bind(model) : maxImagesPerCallRaw;
	const supportsFileInputs = overrideSupportsFileInputs !== void 0 ? overrideSupportsFileInputs({ model }) : model.supportsFileInputs;
	const supportsMaskInputs = overrideSupportsMaskInputs !== void 0 ? overrideSupportsMaskInputs({ model }) : model.supportsMaskInputs;
	return {
		specificationVersion: "v4",
		provider: providerId ?? overrideProvider?.({ model }) ?? model.provider,
		modelId: modelId ?? overrideModelId?.({ model }) ?? model.modelId,
		maxImagesPerCall,
		supportsFileInputs,
		supportsMaskInputs,
		async doGenerate(params) {
			const transformedParams = await doTransform({ params });
			const doGenerate = async () => await model.doGenerate(transformedParams);
			return wrapGenerate ? await wrapGenerate({
				doGenerate,
				params: transformedParams,
				model
			}) : await doGenerate();
		}
	};
};
// src/middleware/wrap-provider.ts
/**
* Wraps a ProviderV4 instance with middleware functionality.
* This function allows you to apply middleware to all language models
* from the provider, enabling you to transform parameters, wrap generate
* operations, and wrap stream operations for every language model.
*
* @param options - Configuration options for wrapping the provider.
* @param options.provider - The original ProviderV4 instance to be wrapped.
* @param options.languageModelMiddleware - The middleware to be applied to all language models from the provider. When multiple middlewares are provided, the first middleware will transform the input first, and the last middleware will be wrapped directly around the model.
* @param options.imageModelMiddleware - Optional middleware to be applied to all image models from the provider. When multiple middlewares are provided, the first middleware will transform the input first, and the last middleware will be wrapped directly around the model.
* @returns A new ProviderV4 instance with middleware applied to all language models.
*/
function wrapProvider({ provider, languageModelMiddleware, imageModelMiddleware }) {
	const providerV4 = asProviderV4(provider);
	return {
		specificationVersion: "v4",
		languageModel: (modelId) => wrapLanguageModel({
			model: providerV4.languageModel(modelId),
			middleware: languageModelMiddleware
		}),
		embeddingModel: providerV4.embeddingModel,
		imageModel: (modelId) => {
			let model = providerV4.imageModel(modelId);
			if (imageModelMiddleware != null) model = wrapImageModel({
				model,
				middleware: imageModelMiddleware
			});
			return model;
		},
		transcriptionModel: providerV4.transcriptionModel,
		speechModel: providerV4.speechModel,
		rerankingModel: providerV4.rerankingModel,
		...providerV4.files != null ? { files: providerV4.files } : {},
		...providerV4.skills != null ? { skills: providerV4.skills } : {}
	};
}
// src/ui/convert-file-list-to-file-ui-parts.ts
async function convertFileListToFileUIParts(files) {
	if (files == null) return [];
	if (!globalThis.FileList || !(files instanceof globalThis.FileList)) throw new UnsupportedFunctionalityError$1({
		functionality: "FileList",
		message: "FileList is not supported in the current environment"
	});
	return Promise.all(Array.from(files).map(async (file) => {
		const { name, type } = file;
		return {
			type: "file",
			mediaType: type,
			filename: name,
			url: await new Promise((resolve, reject) => {
				const reader = new FileReader();
				reader.onload = (readerEvent) => {
					resolve(readerEvent.target?.result);
				};
				reader.onerror = (error) => reject(error);
				reader.readAsDataURL(file);
			})
		};
	}));
}
// src/ui/last-assistant-message-is-complete-with-approval-responses.ts
/**
* Check if the last message is an assistant message with completed tool call approvals.
* The last step of the message must have at least one tool approval response and
* all tool approvals must have a response.
*/
function lastAssistantMessageIsCompleteWithApprovalResponses({ messages }) {
	const message = messages[messages.length - 1];
	if (!message) return false;
	if (message.role !== "assistant") return false;
	const lastStepStartIndex = message.parts.reduce((lastIndex, part, index) => {
		return part.type === "step-start" ? index : lastIndex;
	}, -1);
	const lastStepToolInvocations = message.parts.slice(lastStepStartIndex + 1).filter(isToolUIPart);
	return lastStepToolInvocations.filter((part) => part.state === "approval-responded").length > 0 && lastStepToolInvocations.every((part) => part.state === "output-available" && part.preliminary !== true || part.state === "output-error" || part.state === "output-denied" || part.state === "approval-responded");
}
// src/ui/last-assistant-message-is-complete-with-tool-calls.ts
/**
* Check if the last message is an assistant message with completed tool calls.
* The last step of the message must have at least one tool invocation and
* all tool invocations must have a result. Completed model text may follow
* the tool invocation because client-side tool results update parts in place,
* but trailing text without a completed stream state prevents resubmission.
*/
function lastAssistantMessageIsCompleteWithToolCalls({ messages }) {
	const message = messages[messages.length - 1];
	if (!message) return false;
	if (message.role !== "assistant") return false;
	const lastStepStartIndex = message.parts.reduce((lastIndex, part, index) => {
		return part.type === "step-start" ? index : lastIndex;
	}, -1);
	const lastStepParts = message.parts.slice(lastStepStartIndex + 1);
	const lastStepToolInvocations = lastStepParts.filter(isToolUIPart).filter((part) => !part.providerExecuted);
	const lastToolInvocationIndex = lastStepParts.reduce((lastIndex, part, index) => isToolUIPart(part) && !part.providerExecuted ? index : lastIndex, -1);
	return lastStepToolInvocations.length > 0 && !lastStepParts.slice(lastToolInvocationIndex + 1).some((part) => part.type === "text" && part.state !== "done") && lastStepToolInvocations.every((part) => part.state === "output-available" && part.preliminary !== true || part.state === "output-error");
}
export { normalizeJsonValue as $, NoContentGeneratedError as $t, getEmbeddingModelProviderOptionsTransformer as A, asTranscriptionModelV4 as At, getToolName as B, APICallError as Bt, markSummaryMessage as C, InvalidToolApprovalError as Cn, createNullLanguageModelUsage as Ct, createDownload as D, VERSION as Dt, getTextFromDataUrl as E, download as Et, createResolvablePromise as F, asEmbeddingModelV4 as Ft, isFileUIPart as G, Experimental_EvaluationUnsupportedQuestionTypeError as Gt, isCustomContentUIPart as H, EmptyResponseBodyError as Ht, consumeStream as I, createLogWarnings as It, isStaticToolUIPart as J, InvalidPromptError as Jt, isReasoningFileUIPart as K, Experimental_ExtractionRefusalError as Kt, asAsyncIterableStream as L, logWarnings as Lt, setOwn as M, asRerankingModelV4 as Mt, isCausedByAbort as N, asLanguageModelV4 as Nt, cosineSimilarity as O, asProviderV4 as Ot, createStitchableStream as P, asImageModelV4 as Pt, createIdMap as Q, LoadSettingError as Qt, createAsyncIterableStream as R, notify as Rt, isSummaryMessage as S, InvalidToolApprovalSignatureError as Sn, asLanguageModelUsage as St, SerialJobExecutor as T, InvalidArgumentError as Tn, createDefaultDownloadFunction as Tt, isDataUIPart as U, Experimental_DecisionRefusalError as Ut, getToolOrDynamicToolName as V, DownloadError as Vt, isDynamicToolUIPart as W, Experimental_DecisionUnsupportedQuestionTypeError as Wt, isToolOutputErrorUIPart as X, JSONParseError as Xt, isTextUIPart as Y, InvalidResponseDataError as Yt, isToolUIPart as Z, LoadAPIKeyError as Zt, mapToolResults as _, NoObjectGeneratedError as _n, now as _t, wrapImageModel as a, RetryError as an, mergeCallbacks as at, createSummaryMessage as b, ToolCallNotFoundForApprovalError as bn, addImageModelUsage as bt, addToolInputExamplesMiddleware as c, ToolChoiceViolationError as cn, parsePartialJson as ct, extractJsonMiddleware as d, NoSuchToolError as dn, createArrayOutputChunk as dt, NoSuchModelError as en, UI_MESSAGE_STREAM_HEADERS as et, defaultSettingsMiddleware as f, NoVideoGeneratedError as fn, createArrayOutputStreamParser as ft, tokenUsage as g, NoOutputGeneratedError as gn, setAbortTimeout as gt, validateModelMessages as h, NoSpeechGeneratedError as hn, isNonEmptyObject as ht, wrapProvider as i, UnsupportedFunctionalityError as in, isNodeRuntime as it, getEmbeddingModelMaxInputBytesPerCall as j, asSpeechModelV4 as jt, splitArray as k, asVideoModelV4 as kt, simulateStreamingMiddleware as l, ToolCallRepairError as ln, arrayRetryStarts as lt, defaultEmbeddingSettingsMiddleware as m, NoTranscriptGeneratedError as mn, getArrayOutputSnapshot as mt, lastAssistantMessageIsCompleteWithApprovalResponses as n, TooManyEmbeddingValuesForCallError as nn, prepareHeaders as nt, wrapEmbeddingModel as o, UIMessageStreamError as on, hashCanonical as ot, defaultInstructionsMiddleware as p, NoTranslationGeneratedError as pn, createArrayStreamParser as pt, isReasoningUIPart as q, Experimental_ExtractionUnsupportedFieldTypeError as qt, convertFileListToFileUIParts as r, TypeValidationError as rn, isDeepEqualData as rt, wrapLanguageModel as s, UnsupportedModelVersionError as sn, toBase64url as st, lastAssistantMessageIsCompleteWithToolCalls as t, NoSuchProviderReferenceError as tn, writeToServerResponse as tt, extractReasoningMiddleware as u, StreamProviderError as un, arrayStreamParserFactories as ut, groupMessageExchanges as v, NoImageGeneratedError as vn, mergeAbortSignals as vt, simulateReadableStream as w, InvalidStreamPartError as wn, mergeObjects as wt, extractSummary as x, InvalidToolInputError as xn, addLanguageModelUsage as xt, splitMessages as y, MissingToolResultsError as yn, getOwn as yt, getStaticToolName as z, AISDKError as zt };

//# sourceMappingURL=helpers-a8eda3ea.js.map