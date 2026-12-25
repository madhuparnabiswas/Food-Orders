import { GatewayModelId, gateway } from "@ai-sdk/gateway";
import { Arrayable, AssistantContent, AssistantModelMessage, AssistantModelMessage as AssistantModelMessage$1, Context, DataContent, DataContent as DataContent$1, Experimental_SandboxSession, Experimental_ToolCallerTool, FetchFunction, FilePart, FilePart as FilePart$1, FlexibleSchema, HasRequiredKey, IdGenerator, ImagePart, InferSchema, InferToolContext, InferToolInput, InferToolOutput, InferToolSetContext, MaybePromiseLike, ModelMessage, ModelMessage as ModelMessage$1, ProviderOptions, ReasoningFilePart, ReasoningPart, Resolvable, SystemModelMessage, SystemModelMessage as SystemModelMessage$1, TextPart, TextPart as TextPart$1, Tool, ToolCall, ToolCallPart, ToolContent, ToolExecutionOptions, ToolModelMessage, ToolModelMessage as ToolModelMessage$1, ToolResultPart, ToolResultPart as ToolResultPart$1, ToolSet, UserContent, UserModelMessage, UserModelMessage as UserModelMessage$1, WebSocketConstructor } from "@ai-sdk/provider-utils";
import { AISDKError, EmbeddingModelV2, EmbeddingModelV3, EmbeddingModelV4, EmbeddingModelV4Embedding, EmbeddingModelV4Middleware, Experimental_DecisionModelV4, Experimental_DecisionModelV4CallOptions, Experimental_DecisionModelV4Question, Experimental_DecisionModelV4Result, Experimental_EvaluationModelV4, Experimental_ExtractionModelV4, Experimental_ExtractionModelV4CallOptions, Experimental_ExtractionModelV4Field, Experimental_ExtractionModelV4Result, Experimental_ExtractionModelV4Source, ImageModelV2, ImageModelV2ProviderMetadata, ImageModelV3, ImageModelV4, ImageModelV4Middleware, ImageModelV4ProviderMetadata, ImageModelV4Usage, JSONObject, JSONSchema7, JSONSchema7 as JSONSchema7$1, JSONValue as JSONValue$1, LanguageModelV2, LanguageModelV3, LanguageModelV4, LanguageModelV4CallOptions, LanguageModelV4Citation, LanguageModelV4Middleware, LanguageModelV4Prompt, LanguageModelV4Source, LanguageModelV4ToolCall, LanguageModelV4Usage, ModelProviderOptionsInput, RerankingModelV3, RerankingModelV4, SharedV4AudioFormat, SharedV4ProviderMetadata, SharedV4ProviderReference, SharedV4Warning, SpeechModelV2, SpeechModelV3, SpeechModelV4, TranscriptionModelV2, TranscriptionModelV3, TranscriptionModelV4, TranscriptionModelV4TimestampGranularity } from "@ai-sdk/provider";
import { ZodType } from "zod/v4";
import { ServerResponse } from "node:http";
/**
 * Additional provider-specific metadata that is returned from the provider.
 *
 * This is needed to enable provider-specific functionality that can be
 * fully encapsulated in the provider.
 */
type ProviderMetadata = SharedV4ProviderMetadata;
/** A reference supporting a generated text part. */
type Citation = LanguageModelV4Citation;
/**
 * Embedding model that is used by the AI SDK.
 */
type EmbeddingModel = string | EmbeddingModelV4 | EmbeddingModelV3 | EmbeddingModelV2<string>;
/**
 * Embedding.
 */
type Embedding = EmbeddingModelV4Embedding;
/**
 * Middleware for embedding models.
 * Accepts both V3 and V4 middleware types for backward compatibility.
 *
 * Uses EmbeddingModelV4Middleware as the base but relaxes specificationVersion
 * to accept any string (including 'v3') and makes it optional.
 */
type EmbeddingModelMiddleware = Omit<EmbeddingModelV4Middleware, 'specificationVersion'> & {
  readonly specificationVersion?: string;
};
/**
 * Image model that is used by the AI SDK.
 */
type ImageModel = string | ImageModelV4 | ImageModelV3 | ImageModelV2;
/**
 * Metadata from the model provider for this call.
 */
type ImageModelProviderMetadata = ImageModelV4ProviderMetadata | ImageModelV2ProviderMetadata;
/**
 * Middleware for image models.
 * Accepts both V3 and V4 middleware types for backward compatibility.
 *
 * Uses ImageModelV4Middleware as the base but relaxes specificationVersion
 * to accept any string (including 'v3') and makes it optional.
 */
type ImageModelMiddleware = Omit<ImageModelV4Middleware, 'specificationVersion'> & {
  readonly specificationVersion?: string;
};
type JSONValue = JSONValue$1;
declare global {
  /**
   * Global interface that can be augmented by third-party packages to register custom model IDs.
   *
   * You can register model IDs in two ways:
   *
   * 1. Register based on Model IDs from a provider package:
   * @example
   * ```typescript
   * import { openai } from '@ai-sdk/openai';
   * type OpenAIResponsesModelId = Parameters<typeof openai>[0];
   *
   * declare global {
   *   interface RegisteredProviderModels {
   *     openai: OpenAIResponsesModelId;
   *   }
   * }
   * ```
   *
   * 2. Register individual model IDs directly as keys:
   * @example
   * ```typescript
   * declare global {
   *   interface RegisteredProviderModels {
   *     'my-provider:my-model': any;
   *     'my-provider:another-model': any;
   *   }
   * }
   * ```
   */
  interface RegisteredProviderModels {}
}
/**
 * Global provider model ID type that defaults to GatewayModelId but can be augmented
 * by third-party packages via declaration merging.
 */
type GlobalProviderModelId = [keyof RegisteredProviderModels] extends [never] ? GatewayModelId : keyof RegisteredProviderModels | RegisteredProviderModels[keyof RegisteredProviderModels];
/**
 * Language model that is used by the AI SDK.
 */
type LanguageModel = GlobalProviderModelId | LanguageModelV4 | LanguageModelV3 | LanguageModelV2;
/**
 * Reason why a language model finished generating a response.
 *
 * Can be one of the following:
 * - `stop`: model generated stop sequence
 * - `length`: model generated maximum number of tokens
 * - `content-filter`: content filter violation stopped the model
 * - `tool-calls`: model triggered tool calls
 * - `error`: model stopped because of an error
 * - `interrupted`: provider stream ended without a completion signal; output may be incomplete
 * - `other`: model stopped for other reasons
 */
type FinishReason = 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'interrupted' | 'other';
/**
 * Registry for call warning variants. Packages that expose additional warning
 * protocols can augment this interface.
 */
interface CallWarningRegistry {
  sharedV4: SharedV4Warning;
}
/**
 * Warning from the model provider for this call. The call will proceed, but e.g.
 * some settings might not be supported, which can lead to suboptimal results.
 */
type CallWarning = CallWarningRegistry[keyof CallWarningRegistry];
/**
 * A source that has been used as input to generate the response.
 */
type Source = LanguageModelV4Source;
/**
 * Tool choice for the generation. It supports the following settings:
 *
 * - `auto` (default): the model can choose whether and which tools to call.
 * - `required`: the model must call a tool. It can choose which tool to call.
 * - `none`: the model must not call tools
 * - `{ type: 'tool', toolName: string (typed) }`: the model must call the specified tool
 */
type ToolChoice<TOOLS extends Record<string, unknown>> = 'auto' | 'none' | 'required' | {
  type: 'tool';
  toolName: Extract<keyof TOOLS, string>;
};
/**
 * Middleware for language models.
 * Accepts both V3 and V4 middleware types for backward compatibility.
 *
 * Uses LanguageModelV4Middleware as the base but relaxes specificationVersion
 * to accept any string (including 'v3') and makes it optional.
 */
type LanguageModelMiddleware = Omit<LanguageModelV4Middleware, 'specificationVersion'> & {
  readonly specificationVersion?: string;
};
/**
 * Metadata for a language model request.
 */
type LanguageModelRequestMetadata = {
  /** HTTP origin used for this request, without URL credentials, paths, queries or fragments. */
  readonly url?: string;
  /**
   * The input messages that were sent to the model for this step.
   */
  readonly messages?: Array<ModelMessage$1>;
  /**
   * Request HTTP body that was sent to the provider API.
   */
  readonly body?: unknown;
};
/**
 * A message that was generated during the generation process.
 * It can be either an assistant message or a tool message.
 */
type ResponseMessage = AssistantModelMessage$1 | ToolModelMessage$1;
/**
 * Metadata for a language model response.
 */
type LanguageModelResponseMetadata = {
  /**
   * The response messages that were generated during the call.
   * Response messages can be either assistant messages or tool messages.
   * They contain a generated id.
   */
  readonly messages: Array<ResponseMessage>;
  /**
   * ID for the generated response.
   */
  readonly id: string;
  /**
   * Timestamp for the start of the generated response.
   */
  readonly timestamp: Date;
  /**
   * The ID of the response model that was used to generate the response.
   */
  readonly modelId: string;
  /**
   * Response headers (available only for providers that use HTTP requests).
   */
  readonly headers?: Record<string, string>;
  /**
   * Response body (available only for providers that use HTTP requests).
   */
  readonly body?: unknown;
};
/**
 * Reranking model that is used by the AI SDK.
 */
type RerankingModel = string | RerankingModelV4 | RerankingModelV3;
/**
 * Provider for language, text embedding, and image models.
 */
type Provider = {
  /**
   * Returns the language model with the given id.
   * The model id is then passed to the provider function to get the model.
   *
   * @param {string} modelId - The id of the model to return.
   *
   * @returns {LanguageModel} The language model associated with the id
   *
   * @throws {NoSuchModelError} If no such model exists.
   */
  languageModel(modelId: string): LanguageModel;
  /**
   * Returns the text embedding model with the given id.
   * The model id is then passed to the provider function to get the model.
   *
   * @param {string} modelId - The id of the model to return.
   *
   * @returns {EmbeddingModel} The embedding model associated with the id
   *
   * @throws {NoSuchModelError} If no such model exists.
   */
  embeddingModel(modelId: string): EmbeddingModel;
  /**
   * Returns the image model with the given id.
   * The model id is then passed to the provider function to get the model.
   *
   * @param {string} modelId - The id of the model to return.
   *
   * @returns {ImageModel} The image model associated with the id
   */
  imageModel(modelId: string): ImageModel;
  /**
   * Returns the reranking model with the given id.
   * The model id is then passed to the provider function to get the model.
   *
   * @param {string} modelId - The id of the model to return.
   *
   * @returns {RerankingModel} The reranking model associated with the id
   *
   * @throws {NoSuchModelError} If no such model exists.
   */
  rerankingModel?(modelId: string): RerankingModel;
};
type ProviderReference = SharedV4ProviderReference;
/**
 * Speech model that is used by the AI SDK.
 */
type SpeechModel = string | SpeechModelV4 | SpeechModelV3 | SpeechModelV2;
type SpeechModelResponseMetadata = {
  /**
   * Timestamp for the start of the generated response.
   */
  timestamp: Date;
  /**
   * The ID of the response model that was used to generate the response.
   */
  modelId: string;
  /**
   * Response headers.
   */
  headers?: Record<string, string>;
  /**
   * Response body.
   */
  body?: unknown;
};
/**
 * Transcription model that is used by the AI SDK.
 */
type TranscriptionModel = string | TranscriptionModelV4 | TranscriptionModelV3 | TranscriptionModelV2;
type TranscriptionModelResponseMetadata = {
  /**
   * Timestamp for the start of the generated response.
   */
  timestamp: Date;
  /**
   * The ID of the response model that was used to generate the response.
   */
  modelId: string;
  /**
   * Response headers.
   */
  headers?: Record<string, string>;
};
/**
 * Represents the number of tokens used in a prompt and completion.
 */
type LanguageModelUsage = {
  /**
   * The total number of input (prompt) tokens used.
   */
  inputTokens: number | undefined;
  /**
   * Detailed information about the input tokens.
   */
  inputTokenDetails: {
    /**
     * The number of non-cached input (prompt) tokens used.
     */
    noCacheTokens: number | undefined;
    /**
     * The number of cached input (prompt) tokens read.
     */
    cacheReadTokens: number | undefined;
    /**
     * The number of cached input (prompt) tokens written.
     */
    cacheWriteTokens: number | undefined;
  };
  /**
   * The number of total output (completion) tokens used.
   */
  outputTokens: number | undefined;
  /**
   * Detailed information about the output tokens.
   */
  outputTokenDetails: {
    /**
     * The number of text tokens used.
     */
    textTokens: number | undefined;
    /**
     * The number of reasoning tokens used.
     */
    reasoningTokens: number | undefined;
  };
  /**
   * The total number of tokens used.
   */
  totalTokens: number | undefined;
  /**
   * Raw usage information from the provider.
   *
   * This is the usage information in the shape that the provider returns.
   * It can include additional information that is not part of the standard usage information.
   */
  raw?: JSONObject;
};
/**
 * Represents the number of tokens used in an embedding.
 */
type EmbeddingModelUsage = {
  /**
   * The number of tokens used in the embedding.
   */
  tokens: number;
};
declare function asLanguageModelUsage(usage: LanguageModelV4Usage): LanguageModelUsage;
declare function createNullLanguageModelUsage(): LanguageModelUsage;
declare function addLanguageModelUsage(usage1: LanguageModelUsage, usage2: LanguageModelUsage): LanguageModelUsage;
/**
 * Usage information for an image model call.
 */
type ImageModelUsage = ImageModelV4Usage;
/**
 * Warning from the model provider for this call. The call will proceed, but e.g.
 * some settings might not be supported, which can lead to suboptimal results.
 */
type Warning = SharedV4Warning;
/**
 * A function for logging warnings.
 *
 * You can assign it to the `AI_SDK_LOG_WARNINGS` global variable to use it as the default warning logger.
 *
 * @example
 * ```ts
 * globalThis.AI_SDK_LOG_WARNINGS = (options) => {
 *   console.log('WARNINGS:', options.warnings, options.provider, options.model);
 * };
 * ```
 */
type LogWarningsFunction = (options: {
  /**
   * The warnings returned by the model provider.
   */
  warnings: Warning[];
  /**
   * The provider id used for the call, if scoped to a specific provider.
   */
  provider?: string;
  /**
   * The model id used for the call, if scoped to a specific provider.
   */
  model?: string;
}) => void;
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
declare const logWarnings: LogWarningsFunction;
/**
 * Event passed to the `onStart` callback for embed and embedMany operations.
 *
 * Called when the operation begins, before the embedding model is called.
 */
type EmbedStartEvent<RUNTIME_CONTEXT extends Context = Context> = {
  /** User-defined runtime context. */
  readonly runtimeContext: RUNTIME_CONTEXT;
  /** Unique identifier for this embed call, used to correlate events. */
  readonly callId: string;
  /** Identifies the operation type (e.g. 'ai.embed' or 'ai.embedMany'). */
  readonly operationId: string;
  /** The provider identifier (e.g., 'openai', 'anthropic'). */
  readonly provider: string;
  /** The specific model identifier (e.g., 'text-embedding-3-small'). */
  readonly modelId: string;
  /** The value(s) being embedded. A string for embed, an array for embedMany. */
  readonly value: string | Array<string>;
  /** Requested output dimensions, when specified. */
  readonly dimensions?: number;
  /** Maximum number of retries for failed requests. */
  readonly maxRetries: number;
  /** Additional HTTP headers sent with the request. */
  readonly headers: Record<string, string | undefined> | undefined;
  /** Additional provider-specific options. */
  readonly providerOptions: ProviderOptions | undefined;
};
/**
 * Event passed to the `onEnd` callback for embed and embedMany operations.
 *
 * Called when the operation completes, after the embedding model returns.
 */
type EmbedEndEvent<RUNTIME_CONTEXT extends Context = Context> = {
  /** User-defined runtime context. */
  readonly runtimeContext: RUNTIME_CONTEXT;
  /** Unique identifier for this embed call, used to correlate events. */
  readonly callId: string;
  /** Identifies the operation type (e.g. 'ai.embed' or 'ai.embedMany'). */
  readonly operationId: string;
  /** The provider identifier (e.g., 'openai', 'anthropic'). */
  readonly provider: string;
  /** The specific model identifier (e.g., 'text-embedding-3-small'). */
  readonly modelId: string;
  /** The value(s) that were embedded. A string for embed, an array for embedMany. */
  readonly value: string | Array<string>;
  /** The resulting embedding(s). A single vector for embed, an array for embedMany. */
  readonly embedding: Embedding | Array<Embedding>;
  /** Token usage for the embedding operation. */
  readonly usage: EmbeddingModelUsage;
  /** Warnings from the embedding model, e.g. unsupported settings. */
  readonly warnings: Array<Warning>;
  /** Optional provider-specific metadata. */
  readonly providerMetadata: ProviderMetadata | undefined;
  /** Response data including headers and body. A single response for embed, an array for embedMany. */
  readonly response: {
    headers?: Record<string, string>;
    body?: unknown;
  } | Array<{
    headers?: Record<string, string>;
    body?: unknown;
  } | undefined> | undefined;
};
/**
 * Event fired when an individual embedding model call (inner operation doEmbed) begins.
 *
 * For `embed`, there is one call. For `embedMany`, there may be multiple
 * calls when values are chunked.
 */
type EmbeddingModelCallStartEvent = {
  /** Unique identifier for this embed call, used to correlate events. */
  readonly callId: string;
  /** Unique identifier for this individual doEmbed invocation, used to correlate start/finish within parallel chunks. */
  readonly embedCallId: string;
  /** Identifies the inner operation (e.g. 'ai.embed.doEmbed' or 'ai.embedMany.doEmbed'). */
  readonly operationId: string;
  /** The provider identifier. */
  readonly provider: string;
  /** The specific model identifier. */
  readonly modelId: string;
  /** The values being embedded in this particular model call. */
  readonly values: Array<string>;
  /** Requested output dimensions, when specified. */
  readonly dimensions?: number;
};
/**
 * Event fired when an individual embedding model call (doEmbed) completes.
 *
 * Contains the embeddings, usage, and any warnings from the model response.
 */
type EmbeddingModelCallEndEvent = {
  /** Unique identifier for this embed call, used to correlate events. */
  readonly callId: string;
  /** Unique identifier for this individual doEmbed invocation, used to correlate start/finish within parallel chunks. */
  readonly embedCallId: string;
  /** Identifies the inner operation (e.g. 'ai.embed.doEmbed' or 'ai.embedMany.doEmbed'). */
  readonly operationId: string;
  /** The provider identifier. */
  readonly provider: string;
  /** The specific model identifier. */
  readonly modelId: string;
  /** The values that were embedded in this particular model call. */
  readonly values: Array<string>;
  /** The resulting embeddings from the model call. */
  readonly embeddings: Array<Embedding>;
  /** Token usage for this model call. */
  readonly usage: EmbeddingModelUsage;
};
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
declare const download: ({ url, maxBytes, abortSignal, fetch }: {
  url: URL;
  maxBytes?: number;
  abortSignal?: AbortSignal;
  fetch?: FetchFunction;
}) => Promise<{
  data: Uint8Array<ArrayBufferLike>;
  mediaType: string | undefined;
}>;
/**
 * Experimental. Can change in patch versions without warning.
 *
 * Download function. Called with the array of URLs and a boolean indicating
 * whether the URL is supported by the model.
 *
 * The download function can decide for each URL:
 * - to return null (which means that the URL should be passed to the model)
 * - to download the asset and return the data (incl. retries, authentication, etc.)
 *
 * Should throw DownloadError if the download fails.
 *
 * Should return an array of objects sorted by the order of the requested downloads.
 * For each object, the data should be a Uint8Array if the URL was downloaded.
 * For each object, the mediaType should be the media type of the downloaded asset.
 * For each object, the data should be null if the URL should be passed through as is.
 */
type DownloadFunction = (options: Array<{
  url: URL;
  isUrlSupportedByModel: boolean;
  /** Signal for cancellation and timeouts of the enclosing call. */
  abortSignal?: AbortSignal;
}>) => PromiseLike<Array<{
  data: Uint8Array;
  mediaType: string | undefined;
} | null>>;
/**
 * Default download function.
 * Downloads the file if it is not supported by the model.
 */
declare const createDefaultDownloadFunction: (downloadFn?: typeof download, abortSignal?: AbortSignal) => DownloadFunction;
/** Shared text, JSON data, or ordered multimodal parts for a decision. */
type DecisionState = string | Readonly<JSONObject> | readonly DecisionStatePart[];
type DecisionStatePart = TextPart$1 | FilePart$1 | {
  type: 'json';
  value: JSONValue$1;
};
type DecisionModel = string | Experimental_DecisionModelV4 | Experimental_EvaluationModelV4;
type DecisionAnswer<QUESTION extends Experimental_DecisionModelV4Question> = QUESTION extends {
  type: 'choice';
  criteria: infer CRITERIA;
} ? {
  type: 'choice';
  choice: Extract<keyof CRITERIA, string>;
  probabilities?: Record<Extract<keyof CRITERIA, string>, number>;
} : QUESTION extends {
  type: 'score';
} ? {
  type: 'score';
  score: number;
  probabilities?: Record<string, number>;
} : QUESTION extends {
  type: 'box';
} ? {
  type: 'box';
  box: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
} : {
  type: 'boolean';
  probability: number;
};
type DecisionResult<QUESTIONS extends Record<string, Experimental_DecisionModelV4Question>> = {
  readonly answers: { [ID in keyof QUESTIONS]: DecisionAnswer<QUESTIONS[ID]>; };
  readonly usage: {
    inputTokens: number | undefined;
    outputTokens: number | undefined;
    totalTokens: number | undefined;
  };
  readonly warnings: Experimental_DecisionModelV4Result['warnings'];
  readonly rounding: Experimental_DecisionModelV4Result['rounding'];
  readonly providerMetadata: Experimental_DecisionModelV4Result['providerMetadata'];
  readonly response: NonNullable<Experimental_DecisionModelV4Result['response']> & {
    timestamp: Date;
    modelId: string;
  };
};
/**
 * Event passed to the `onStart` callback for decision operations.
 *
 * Called when the operation begins, before the decision model is called.
 */
type DecideStartEvent<RUNTIME_CONTEXT extends Context = Context> = {
  /** User-defined runtime context. */
  readonly runtimeContext: RUNTIME_CONTEXT;
  /** Unique identifier for this decision call, used to correlate events. */
  readonly callId: string;
  /** Identifies the operation type (`ai.decide`). */
  readonly operationId: 'ai.decide';
  /** The provider identifier. */
  readonly provider: string;
  /** The decision model identifier. */
  readonly modelId: string;
  /** The shared state used to make decisions. */
  readonly state: DecisionState;
  /** The questions to decide against the shared state. */
  readonly questions: Readonly<Record<string, Experimental_DecisionModelV4Question>>;
  /** Maximum output tokens requested for the decision. */
  readonly maxOutputTokens?: number;
  /** Reasoning effort requested for the decision. */
  readonly reasoning?: Experimental_DecisionModelV4CallOptions['reasoning'];
  /** Maximum number of retries for the decision model call. */
  readonly maxRetries: number;
  /** Additional HTTP headers sent with the request. */
  readonly headers: Record<string, string> | undefined;
  /** Additional provider-specific options. */
  readonly providerOptions: ProviderOptions;
};
/**
 * Event passed to the `onEnd` callback for decision operations.
 *
 * Called when the operation completes successfully.
 */
type DecideEndEvent<RUNTIME_CONTEXT extends Context = Context> = DecideStartEvent<RUNTIME_CONTEXT> & {
  /** Exactly one typed answer per question ID. */
  readonly answers: DecisionResult<Record<string, Experimental_DecisionModelV4Question>>['answers'];
  /** Token usage for the decision operation. */
  readonly usage: DecisionResult<Record<string, Experimental_DecisionModelV4Question>>['usage'];
  /** Warnings from the decision model. */
  readonly warnings: DecisionResult<Record<string, Experimental_DecisionModelV4Question>>['warnings'];
  /** Provider-declared decimal precision for probabilities and scores. */
  readonly rounding: DecisionResult<Record<string, Experimental_DecisionModelV4Question>>['rounding'];
  /** Optional provider-specific metadata. */
  readonly providerMetadata: DecisionResult<Record<string, Experimental_DecisionModelV4Question>>['providerMetadata'];
  /** Response metadata, including the resolved model ID and timestamp. */
  readonly response: DecisionResult<Record<string, Experimental_DecisionModelV4Question>>['response'];
};
/**
 * Event fired when the decision model call begins.
 *
 * The logical model call includes any provider retries.
 */
type DecisionModelCallStartEvent = {
  /** Unique identifier for the outer decision call. */
  readonly callId: string;
  /** Identifies the inner operation (`ai.decide.doDecide`). */
  readonly operationId: 'ai.decide.doDecide';
  /** The provider identifier. */
  readonly provider: string;
  /** The decision model identifier. */
  readonly modelId: string;
  /** The shared state used to make decisions. */
  readonly state: Experimental_DecisionModelV4CallOptions['state'];
  /** The questions to decide against the shared state. */
  readonly questions: Experimental_DecisionModelV4CallOptions['questions'];
};
/**
 * Event fired after the decision model response has been validated.
 *
 * Contains the result of the logical model call, including any retries.
 */
type DecisionModelCallEndEvent = DecisionModelCallStartEvent & {
  /** Exactly one answer per question ID. */
  readonly answers: Experimental_DecisionModelV4Result['answers'];
  /** Token usage reported by the decision model. */
  readonly usage?: Experimental_DecisionModelV4Result['usage'];
  /** Warnings from the decision model. */
  readonly warnings: Experimental_DecisionModelV4Result['warnings'];
  /** Provider-declared decimal precision for probabilities and scores. */
  readonly rounding?: Experimental_DecisionModelV4Result['rounding'];
  /** Optional provider-specific metadata. */
  readonly providerMetadata?: Experimental_DecisionModelV4Result['providerMetadata'];
  /** Optional raw response metadata from the provider. */
  readonly response?: Experimental_DecisionModelV4Result['response'];
};
type ExtractionModel = string | Experimental_ExtractionModelV4;
type ExtractionValue<FIELD extends Experimental_ExtractionModelV4Field> = FIELD extends {
  type: 'number' | 'duration';
} ? number : FIELD extends {
  type: 'list';
  items: infer ITEMS;
} ? ITEMS extends 'number' ? number[] : string[] : string;
type ExtractionAnswer<FIELD extends Experimental_ExtractionModelV4Field> = FIELD extends {
  type: 'list';
} ? {
  type: 'list';
  value: ExtractionValue<FIELD> | null;
  pNull?: number;
  confidence?: number;
  items?: Array<{
    confidence?: number;
    source?: Experimental_ExtractionModelV4Source;
  }>;
} : {
  type: FIELD['type'];
  value: ExtractionValue<FIELD> | null;
  guess?: ExtractionValue<FIELD>;
  pNull?: number;
  confidence?: number;
  source?: Experimental_ExtractionModelV4Source;
};
type ExtractionResult<FIELDS extends Record<string, Experimental_ExtractionModelV4Field>> = {
  readonly answers: { [ID in keyof FIELDS]: ExtractionAnswer<FIELDS[ID]>; };
  readonly usage: {
    inputTokens: number | undefined;
    outputTokens: number | undefined;
    totalTokens: number | undefined;
  };
  readonly warnings: Experimental_ExtractionModelV4Result['warnings'];
  readonly providerMetadata: Experimental_ExtractionModelV4Result['providerMetadata'];
  readonly response: NonNullable<Experimental_ExtractionModelV4Result['response']> & {
    timestamp: Date;
    modelId: string;
  };
};
/**
 * Event passed to the `onStart` callback for extraction operations.
 *
 * Called when the operation begins, before the extraction model is called.
 */
type ExtractStartEvent<RUNTIME_CONTEXT extends Context = Context> = {
  /** User-defined runtime context. */
  readonly runtimeContext: RUNTIME_CONTEXT;
  /** Unique identifier for this extraction call, used to correlate events. */
  readonly callId: string;
  /** Identifies the operation type (`ai.extract`). */
  readonly operationId: 'ai.extract';
  /** The provider identifier. */
  readonly provider: string;
  /** The extraction model identifier. */
  readonly modelId: string;
  /** The shared state to extract field values from. */
  readonly state: DecisionState;
  /** The fields to extract from the shared state. */
  readonly fields: Readonly<Record<string, Experimental_ExtractionModelV4Field>>;
  /** `YYYY-MM-DD` date that anchors relative dates and dates without a year. */
  readonly referenceDate?: string;
  /** Maximum output tokens requested for the extraction. */
  readonly maxOutputTokens?: number;
  /** Reasoning effort requested for the extraction. */
  readonly reasoning?: Experimental_ExtractionModelV4CallOptions['reasoning'];
  /** Maximum number of retries for the extraction model call. */
  readonly maxRetries: number;
  /** Additional HTTP headers sent with the request. */
  readonly headers: Record<string, string> | undefined;
  /** Additional provider-specific options. */
  readonly providerOptions: ProviderOptions;
};
/**
 * Event passed to the `onEnd` callback for extraction operations.
 *
 * Called when the operation completes successfully.
 */
type ExtractEndEvent<RUNTIME_CONTEXT extends Context = Context> = ExtractStartEvent<RUNTIME_CONTEXT> & {
  /** Exactly one typed answer per field ID. */
  readonly answers: ExtractionResult<Record<string, Experimental_ExtractionModelV4Field>>['answers'];
  /** Token usage for the extraction operation. */
  readonly usage: ExtractionResult<Record<string, Experimental_ExtractionModelV4Field>>['usage'];
  /** Warnings from the extraction model. */
  readonly warnings: ExtractionResult<Record<string, Experimental_ExtractionModelV4Field>>['warnings'];
  /** Optional provider-specific metadata. */
  readonly providerMetadata: ExtractionResult<Record<string, Experimental_ExtractionModelV4Field>>['providerMetadata'];
  /** Response metadata, including the resolved model ID and timestamp. */
  readonly response: ExtractionResult<Record<string, Experimental_ExtractionModelV4Field>>['response'];
};
/**
 * Event fired when the extraction model call begins.
 *
 * The logical model call includes any provider retries.
 */
type ExtractionModelCallStartEvent = {
  /** Unique identifier for the outer extraction call. */
  readonly callId: string;
  /** Identifies the inner operation (`ai.extract.doExtract`). */
  readonly operationId: 'ai.extract.doExtract';
  /** The provider identifier. */
  readonly provider: string;
  /** The extraction model identifier. */
  readonly modelId: string;
  /** The shared state to extract field values from. */
  readonly state: Experimental_ExtractionModelV4CallOptions['state'];
  /** The fields to extract from the shared state. */
  readonly fields: Experimental_ExtractionModelV4CallOptions['fields'];
  /** `YYYY-MM-DD` date that anchors relative dates and dates without a year. */
  readonly referenceDate?: Experimental_ExtractionModelV4CallOptions['referenceDate'];
};
/**
 * Event fired after the extraction model response has been validated.
 *
 * Contains the result of the logical model call, including any retries.
 */
type ExtractionModelCallEndEvent = ExtractionModelCallStartEvent & {
  /** Exactly one answer per field ID. */
  readonly answers: Experimental_ExtractionModelV4Result['answers'];
  /** Token usage reported by the extraction model. */
  readonly usage?: Experimental_ExtractionModelV4Result['usage'];
  /** Warnings from the extraction model. */
  readonly warnings: Experimental_ExtractionModelV4Result['warnings'];
  /** Optional provider-specific metadata. */
  readonly providerMetadata?: Experimental_ExtractionModelV4Result['providerMetadata'];
  /** Optional raw response metadata from the provider. */
  readonly response?: Experimental_ExtractionModelV4Result['response'];
};
/**
 * Model-facing generation controls. These settings influence how the model
 * generates its response (token limits, sampling, penalties, stop sequences,
 * seed, reasoning).
 */
type LanguageModelCallOptions = {
  /**
   * Maximum number of tokens to generate.
   */
  maxOutputTokens?: number;
  /**
   * Temperature setting. The range depends on the provider and model.
   *
   * It is recommended to set either `temperature` or `topP`, but not both.
   */
  temperature?: number;
  /**
   * Nucleus sampling. This is a number between 0 and 1.
   *
   * E.g. 0.1 would mean that only tokens with the top 10% probability mass
   * are considered.
   *
   * It is recommended to set either `temperature` or `topP`, but not both.
   */
  topP?: number;
  /**
   * Only sample from the top K options for each subsequent token.
   *
   * Used to remove "long tail" low probability responses.
   * Recommended for advanced use cases only. You usually only need to use temperature.
   */
  topK?: number;
  /**
   * Presence penalty setting. It affects the likelihood of the model to
   * repeat information that is already in the prompt.
   *
   * The presence penalty is a number between -1 (increase repetition)
   * and 1 (maximum penalty, decrease repetition). 0 means no penalty.
   */
  presencePenalty?: number;
  /**
   * Frequency penalty setting. It affects the likelihood of the model
   * to repeatedly use the same words or phrases.
   *
   * The frequency penalty is a number between -1 (increase repetition)
   * and 1 (maximum penalty, decrease repetition). 0 means no penalty.
   */
  frequencyPenalty?: number;
  /**
   * Stop sequences.
   * If set, the model will stop generating text when one of the stop sequences is generated.
   * Providers may have limits on the number of stop sequences.
   */
  stopSequences?: string[];
  /**
   * The seed (integer) to use for random sampling. If set and supported
   * by the model, calls will generate deterministic results.
   */
  seed?: number;
  /**
   * Reasoning effort level for the model. Controls how much reasoning
   * the model performs before generating a response.
   *
   * Use `'provider-default'` to use the provider's default reasoning level.
   * Use `'none'` to disable reasoning (if supported by the provider).
   */
  reasoning?: LanguageModelV4CallOptions['reasoning'];
};
/**
 * Timeout configuration for API calls. Can be specified as:
 * - A number representing milliseconds
 * - An object with `totalMs` property for the total timeout in milliseconds
 * - An object with `stepMs` property for the timeout of each complete step, including model generation, retries, and local tool execution, in milliseconds
 * - An object with `firstChunkMs` property for the timeout until the first content chunk of each step (streaming only)
 * - An object with `chunkMs` property for the timeout between meaningful model output chunks, starting with the first output and ending when the model response ends (streaming only)
 * - An object with `toolMs` property for the default timeout for all tool executions
 * - An object with `tools` property for per-tool timeout overrides using `{toolName}Ms` keys
 */
type TimeoutConfiguration<TOOLS extends ToolSet> = number | {
  totalMs?: number;
  stepMs?: number;
  firstChunkMs?: number;
  chunkMs?: number;
  toolMs?: number;
  tools?: Partial<Record<`${keyof TOOLS & string}Ms`, number>>;
};
/**
 * Extracts the total timeout value in milliseconds from a TimeoutConfiguration.
 *
 * @param timeout - The timeout configuration.
 * @returns The total timeout in milliseconds, or undefined if no timeout is configured.
 */
declare function getTotalTimeoutMs(timeout: TimeoutConfiguration<any> | undefined): number | undefined;
/**
 * Extracts the step timeout value in milliseconds from a TimeoutConfiguration.
 *
 * @param timeout - The timeout configuration.
 * @returns The step timeout in milliseconds, or undefined if no step timeout is configured.
 */
declare function getStepTimeoutMs(timeout: TimeoutConfiguration<any> | undefined): number | undefined;
/**
 * Extracts the first chunk timeout value in milliseconds from a TimeoutConfiguration.
 * This timeout is for streaming only - it aborts if no content chunk is received within the specified duration.
 *
 * @param timeout - The timeout configuration.
 * @returns The first chunk timeout in milliseconds, or undefined if no first chunk timeout is configured.
 */
declare function getFirstChunkTimeoutMs(timeout: TimeoutConfiguration<any> | undefined): number | undefined;
/**
 * Extracts the chunk timeout value in milliseconds from a TimeoutConfiguration.
 * This timeout is for streaming only - it aborts if no new content chunk is received within the specified duration.
 *
 * @param timeout - The timeout configuration.
 * @returns The chunk timeout in milliseconds, or undefined if no chunk timeout is configured.
 */
declare function getChunkTimeoutMs(timeout: TimeoutConfiguration<any> | undefined): number | undefined;
declare function getToolTimeoutMs<TOOLS extends ToolSet>(timeout: TimeoutConfiguration<TOOLS> | undefined, toolName: keyof TOOLS & string): number | undefined;
/**
 * Request-facing controls. These settings affect transport, retries,
 * cancellation, headers, and timeout – not model generation behavior.
 */
type RequestOptions<TOOLS extends ToolSet = ToolSet> = {
  /**
   * Maximum number of retries. Set to 0 to disable retries.
   *
   * @default 2
   */
  maxRetries?: number;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional HTTP headers to be sent with the request.
   * Only applicable for HTTP-based providers.
   */
  headers?: Record<string, string | undefined>;
  /**
   * Timeout configuration for the request.
   */
  timeout?: TimeoutConfiguration<TOOLS>;
};
declare const systemModelMessageSchema: ZodType<SystemModelMessage$1>;
declare const userModelMessageSchema: ZodType<UserModelMessage$1>;
declare const assistantModelMessageSchema: ZodType<AssistantModelMessage$1>;
declare const toolModelMessageSchema: ZodType<ToolModelMessage$1>;
declare const modelMessageSchema: ZodType<ModelMessage$1>;
/**
 * Instructions to include in the prompt. Can be used with `prompt` or `messages`.
 */
type Instructions = string | SystemModelMessage$1 | Array<SystemModelMessage$1>;
/**
 * Prompt part of the AI function options.
 * It contains instructions, a simple text prompt, or a list of messages.
 */
type Prompt = {
  /**
   * Instructions to include in the prompt. Can be used with `prompt` or `messages`.
   */
  instructions?: Instructions;
  /**
   * Instructions to include in the prompt. Can be used with `prompt` or `messages`.
   *
   * @deprecated Use `instructions` instead.
   */
  system?: Instructions;
  /**
   * Whether system messages are allowed in the `prompt` or `messages` fields.
   *
   * When disabled, system messages must be provided through the `instructions`
   * option.
   *
   * @default false
   */
  allowSystemInMessages?: boolean;
} & ({
  /**
   * A prompt. It can be either a text prompt or a list of messages.
   *
   * You can either use `prompt` or `messages` but not both.
   */
  prompt: string | Array<ModelMessage$1>;
  /**
   * A list of messages.
   *
   * You can either use `prompt` or `messages` but not both.
   */
  messages?: never;
} | {
  /**
   * A list of messages.
   *
   * You can either use `prompt` or `messages` but not both.
   */
  messages: Array<ModelMessage$1>;
  /**
   * A prompt. It can be either a text prompt or a list of messages.
   *
   * You can either use `prompt` or `messages` but not both.
   */
  prompt?: never;
});
/**
 * Converts data content to a base64-encoded string.
 *
 * @param content - Data content to convert.
 * @returns Base64-encoded string.
 */
declare function convertDataContentToBase64String(content: DataContent$1): string;
/** @deprecated Use `LanguageModelCallOptions` combined with `RequestOptions` instead. */
type CallSettings = LanguageModelCallOptions & Omit<RequestOptions, 'timeout'>;
/**
 * Event passed to the `onStart` callback of
 * `generateObject` and `streamObject`.
 *
 * Called when the operation begins, before any LLM call.
 *
 * @deprecated
 */
interface GenerateObjectStartEvent {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** Identifies the operation type (e.g. `'ai.generateObject'` or `'ai.streamObject'`). */
  readonly operationId: string;
  /** The provider identifier (e.g., 'openai', 'anthropic'). */
  readonly provider: string;
  /** The specific model identifier (e.g., 'gpt-4o'). */
  readonly modelId: string;
  /** The system message(s) provided to the model. */
  readonly system: Instructions | undefined;
  /** The prompt string or array of messages if using the prompt option. */
  readonly prompt: string | Array<ModelMessage$1> | undefined;
  /** The messages array if using the messages option. */
  readonly messages: Array<ModelMessage$1> | undefined;
  /** Maximum number of tokens to generate. */
  readonly maxOutputTokens: number | undefined;
  /** Sampling temperature for generation. */
  readonly temperature: number | undefined;
  /** Top-p (nucleus) sampling parameter. */
  readonly topP: number | undefined;
  /** Top-k sampling parameter. */
  readonly topK: number | undefined;
  /** Presence penalty for generation. */
  readonly presencePenalty: number | undefined;
  /** Frequency penalty for generation. */
  readonly frequencyPenalty: number | undefined;
  /** Random seed for reproducible generation. */
  readonly seed: number | undefined;
  /** Maximum number of retries for failed requests. */
  readonly maxRetries: number;
  /** Additional HTTP headers sent with the request. */
  readonly headers: Record<string, string | undefined> | undefined;
  /** Additional provider-specific options. */
  readonly providerOptions: ProviderOptions | undefined;
  /** The output strategy type. */
  readonly output: 'object' | 'array' | 'enum' | 'no-schema';
  /** The JSON Schema used for object generation, if any. */
  readonly schema: Record<string, unknown> | undefined;
  /** Optional name of the schema. */
  readonly schemaName: string | undefined;
  /** Optional description of the schema. */
  readonly schemaDescription: string | undefined;
}
/**
 * Event passed to the `onStepStart` callback of
 * `generateObject` and `streamObject`.
 *
 * Called when the model call (step) begins, before the provider is called.
 * For object generation, there is always exactly one step (step 0).
 *
 * @deprecated
 */
interface GenerateObjectStepStartEvent {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** Zero-based index of the current step. Always `0` for object generation. */
  readonly stepNumber: 0;
  /** The provider identifier (e.g., 'openai', 'anthropic'). */
  readonly provider: string;
  /** The specific model identifier (e.g., 'gpt-4o'). */
  readonly modelId: string;
  /** Additional provider-specific options. */
  readonly providerOptions: ProviderOptions | undefined;
  /** Additional HTTP headers sent with the request. */
  readonly headers: Record<string, string | undefined> | undefined;
  /** The prompt messages in provider format (for telemetry). */
  readonly promptMessages?: LanguageModelV4Prompt;
}
/**
 * Event passed to the `onStepEnd` callback of
 * `generateObject` and `streamObject`.
 *
 * Called when the model call (step) completes, with the raw result
 * before JSON parsing and schema validation.
 *
 * @deprecated
 */
interface GenerateObjectStepEndEvent {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** Zero-based index of the current step. Always `0` for object generation. */
  readonly stepNumber: 0;
  /** The provider identifier (e.g., 'openai', 'anthropic'). */
  readonly provider: string;
  /** The specific model identifier (e.g., 'gpt-4o'). */
  readonly modelId: string;
  /** The unified reason why the generation finished. */
  readonly finishReason: FinishReason;
  /** The token usage of the generated response. */
  readonly usage: LanguageModelUsage;
  /** The raw text output from the model (before JSON parsing). */
  readonly objectText: string;
  /** The reasoning generated by the model, if any. */
  readonly reasoning: string | undefined;
  /** Warnings from the model provider (e.g. unsupported settings). */
  readonly warnings: CallWarning[] | undefined;
  /** Additional request information. */
  readonly request: Omit<LanguageModelRequestMetadata, 'messages'>;
  /** Additional response information. */
  readonly response: Omit<LanguageModelResponseMetadata, 'messages'>;
  /** Additional provider-specific metadata. */
  readonly providerMetadata: ProviderMetadata | undefined;
  /** Milliseconds from the start of the stream to the first chunk (streaming only). */
  readonly msToFirstChunk: number | undefined;
}
/**
 * Event passed to the `onFinish` callback of
 * `generateObject` and `streamObject`.
 *
 * Called when the entire operation completes, including JSON parsing
 * and schema validation. For `streamObject`, the object may be undefined
 * if validation failed (the error is provided in that case).
 *
 * @deprecated
 */
interface GenerateObjectEndEvent<RESULT> {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /**
   * The generated object (typed according to the schema).
   * Always defined for `generateObject`. May be `undefined` for `streamObject`
   * when parsing or validation fails.
   */
  readonly object: RESULT | undefined;
  /**
   * Error from parsing or schema validation, if any.
   * Always `undefined` for `generateObject` (which throws instead).
   */
  readonly error: unknown | undefined;
  /** The reasoning generated by the model, if any. */
  readonly reasoning: string | undefined;
  /** The unified reason why the generation finished. */
  readonly finishReason: FinishReason;
  /** The token usage of the generated response. */
  readonly usage: LanguageModelUsage;
  /** Warnings from the model provider (e.g. unsupported settings). */
  readonly warnings: CallWarning[] | undefined;
  /** Additional request information. */
  readonly request: Omit<LanguageModelRequestMetadata, 'messages'>;
  /** Additional response information. */
  readonly response: Omit<LanguageModelResponseMetadata, 'messages'>;
  /** Additional provider-specific metadata. */
  readonly providerMetadata: ProviderMetadata | undefined;
}
type StandardizedPrompt = {
  /**
   * Instructions.
   */
  instructions: Instructions | undefined;
  /**
   * Messages.
   */
  messages: ModelMessage$1[];
};
/**
 * Converts a prompt input into a standardized prompt with model messages.
 *
 * @param prompt - The prompt definition to standardize.
 * Set `allowSystemInMessages` to true to allow system messages in the
 * `prompt` or `messages` fields. System messages in the `instructions`
 * option are always allowed.
 * @returns The standardized prompt.
 * @throws {InvalidPromptError} When the prompt is invalid.
 */
declare function standardizePrompt({ allowSystemInMessages, system, instructions, prompt, messages }: Prompt): Promise<StandardizedPrompt>;
/**
 * A callback function that can be used with `notify`.
 */
type Callback<EVENT> = (event: EVENT) => PromiseLike<void> | void;
/**
 * Tool names that are enabled for a generation step.
 *
 * `undefined` means no tool restriction is applied. Tool names are object keys
 * at runtime, so the type is restricted to the string keys of the configured
 * tool set.
 */
type ActiveTools<TOOLS extends ToolSet> = ReadonlyArray<keyof TOOLS & string> | undefined;
/**
 * Create a type from an object with all keys and nested keys set to optional.
 * The helper supports normal objects and schemas (which are resolved automatically).
 * It always recurses into arrays.
 *
 * Adopted from [type-fest](https://github.com/sindresorhus/type-fest/tree/main) PartialDeep.
 */
type DeepPartial<T> = T extends FlexibleSchema ? DeepPartialInternal<InferSchema<T>> : DeepPartialInternal<T>;
type DeepPartialInternal<T> = T extends null | undefined | string | number | boolean | symbol | bigint | void | Date | RegExp | ((...arguments_: any[]) => unknown) | (new (...arguments_: any[]) => unknown) ? T : T extends Map<infer KeyType, infer ValueType> ? PartialMap<KeyType, ValueType> : T extends Set<infer ItemType> ? PartialSet<ItemType> : T extends ReadonlyMap<infer KeyType, infer ValueType> ? PartialReadonlyMap<KeyType, ValueType> : T extends ReadonlySet<infer ItemType> ? PartialReadonlySet<ItemType> : T extends object ? T extends ReadonlyArray<infer ItemType> ? ItemType[] extends T ? readonly ItemType[] extends T ? ReadonlyArray<DeepPartialInternal<ItemType | undefined>> : Array<DeepPartialInternal<ItemType | undefined>> : PartialObject<T> : PartialObject<T> : unknown;
type PartialMap<KeyType, ValueType> = {} & Map<DeepPartialInternal<KeyType>, DeepPartialInternal<ValueType>>;
type PartialSet<T> = {} & Set<DeepPartialInternal<T>>;
type PartialReadonlyMap<KeyType, ValueType> = {} & ReadonlyMap<DeepPartialInternal<KeyType>, DeepPartialInternal<ValueType>>;
type PartialReadonlySet<T> = {} & ReadonlySet<DeepPartialInternal<T>>;
type PartialObject<ObjectType extends object> = { [KeyType in keyof ObjectType]?: DeepPartialInternal<ObjectType[KeyType]>; };
type IncludedContext<CONTEXT extends Context | unknown | never> = { [KEY in keyof NoInfer<CONTEXT>]?: boolean; } | undefined;
type IncludedToolsContext<TOOLS extends ToolSet> = { [TOOL_NAME in keyof NoInfer<InferToolSetContext<TOOLS>>]?: IncludedContext<NoInfer<InferToolSetContext<TOOLS>[TOOL_NAME]>>; } | undefined;
/**
 * Telemetry configuration.
 */
type TelemetryOptions<RUNTIME_CONTEXT extends Context = Context, TOOLS extends ToolSet = ToolSet> = {
  /**
   * Enable or disable telemetry. Enabled by default when a telemetry
   * integration is registered. Set to `false` to opt out.
   */
  isEnabled?: boolean;
  /**
   * Enable or disable input recording. Enabled by default.
   *
   * You might want to disable input recording to avoid recording sensitive
   * information, to reduce data transfers, or to increase performance.
   */
  recordInputs?: boolean;
  /**
   * Enable or disable output recording. Enabled by default.
   *
   * You might want to disable output recording to avoid recording sensitive
   * information, to reduce data transfers, or to increase performance.
   */
  recordOutputs?: boolean;
  /**
   * Identifier for this function. Used to group telemetry data by function.
   */
  functionId?: string;
  /**
   * Top-level runtime context properties that should be included in telemetry.
   * Runtime context properties are excluded unless they are explicitly set to `true`.
   */
  includeRuntimeContext?: IncludedContext<RUNTIME_CONTEXT>;
  /**
   * Top-level tool context properties that should be included in telemetry,
   * configured per tool.
   *
   * Tool context properties are excluded unless they are explicitly set to `true`.
   */
  includeToolsContext?: IncludedToolsContext<TOOLS>;
  /**
   * Per-call telemetry integrations that receive lifecycle events during generation.
   *
   * When provided, these integrations will take precedence over the globally registered
   * integrations for this call.
   */
  integrations?: Arrayable<Telemetry>;
};
type KnownGatewayModelId = Extract<GatewayModelId, `${string}/${string}`>;
type ResolveModelForOptions<MODEL> = [keyof RegisteredProviderModels] extends [never] ? string extends MODEL ? MODEL : MODEL extends KnownGatewayModelId ? ReturnType<typeof gateway<MODEL>> : MODEL : MODEL;
type LanguageModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<ResolveModelForOptions<MODEL>, OPTIONS>;
/**
 * A generated file.
 */
interface GeneratedFile {
  /**
   * File as a base64 encoded string.
   */
  readonly base64: string;
  /**
   * File as a Uint8Array.
   */
  readonly uint8Array: Uint8Array;
  /**
   * File decoded as a UTF-8 string. Useful for text-based files such as SVGs.
   *
   * Optional on the interface in AI SDK v7 for backwards compatibility with
   * custom `GeneratedFile` implementations; always populated on
   * `DefaultGeneratedFile` instances returned by the SDK.
   */
  readonly text?: string;
  /**
   * The IANA media type of the file.
   *
   * @see https://www.iana.org/assignments/media-types/media-types.xhtml
   */
  readonly mediaType: string;
  /**
   * Provider-specific metadata for this file.
   */
  readonly providerMetadata?: Record<string, JSONObject>;
}
/**
 * @deprecated Use `GeneratedFile` instead. This alias will be removed in v8.
 */
type Experimental_GeneratedImage = GeneratedFile;
declare class DefaultGeneratedFile implements GeneratedFile {
  private base64Data;
  private uint8ArrayData;
  private textData;
  readonly mediaType: string;
  readonly providerMetadata?: Record<string, JSONObject>;
  constructor({ data, mediaType, providerMetadata }: {
    data: string | Uint8Array | ArrayBuffer;
    mediaType: string;
    providerMetadata?: Record<string, JSONObject>;
  });
  get base64(): string;
  get uint8Array(): Uint8Array<ArrayBufferLike>;
  get text(): string;
}
/**
 * Reasoning output of a text generation. It contains a reasoning.
 */
interface ReasoningOutput {
  type: 'reasoning';
  /**
   * The reasoning text.
   */
  text: string;
  /**
   * Additional provider-specific metadata. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerMetadata?: ProviderMetadata;
}
/**
 * Reasoning file output of a text generation.
 * It contains a file generated as part of reasoning.
 */
interface ReasoningFileOutput {
  type: 'reasoning-file';
  /**
   * The generated file.
   */
  file: GeneratedFile;
  /**
   * Additional provider-specific metadata. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerMetadata?: ProviderMetadata;
}
/**
 * Create a union of the given object's values, and optionally specify which keys to get the values from.
 *
 * Please upvote [this issue](https://github.com/microsoft/TypeScript/issues/31438) if you want to have this type as a built-in in TypeScript.
 *
 * @example
 * ```
 * // data.json
 * {
 * 	'foo': 1,
 * 	'bar': 2,
 * 	'biz': 3
 * }
 *
 * // main.ts
 * import type {ValueOf} from 'type-fest';
 * import data = require('./data.json');
 *
 * export function getData(name: string): ValueOf<typeof data> {
 * 	return data[name];
 * }
 *
 * export function onlyBar(name: string): ValueOf<typeof data, 'bar'> {
 * 	return data[name];
 * }
 *
 * // file.ts
 * import {getData, onlyBar} from './main';
 *
 * getData('foo');
 * //=> 1
 *
 * onlyBar('foo');
 * //=> TypeError ...
 *
 * onlyBar('bar');
 * //=> 2
 * ```
 * @see https://github.com/sindresorhus/type-fest/blob/main/source/value-of.d.ts
 */
type ValueOf<ObjectType, ValueType extends keyof ObjectType = keyof ObjectType> = ObjectType[ValueType];
type BaseToolCall = {
  type: 'tool-call';
  toolCallId: string;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
};
/**
 * A tool call whose `toolName` maps to a tool in the declared tool set,
 * with an `input` type inferred from that tool's input schema.
 */
type StaticToolCall<TOOLS extends ToolSet> = ValueOf<{ [NAME in keyof TOOLS]-?: BaseToolCall & {
  toolName: NAME & string;
  input: InferToolInput<TOOLS[NAME]>;
  dynamic?: false | undefined;
  invalid?: false | undefined;
  error?: never;
  title?: string;
}; }>;
/**
 * A tool call whose `toolName` is only known at runtime, such as an invalid
 * or otherwise untyped call that cannot be matched to the declared tool set.
 */
type DynamicToolCall = BaseToolCall & {
  toolName: string;
  input: unknown;
  dynamic: true;
  title?: string;
  /**
   * True if this is caused by an unparsable tool call or
   * a tool that does not exist.
   */
  invalid?: boolean;
  /**
   * The error that caused the tool call to be invalid.
   */
  error?: unknown;
};
/**
 * A tool call returned by text generation, either statically typed from the
 * declared tool set or dynamically typed when the tool cannot be inferred.
 */
type TypedToolCall<TOOLS extends ToolSet> = StaticToolCall<TOOLS> | DynamicToolCall;
/**
 * Output part that indicates that a tool approval request has been made.
 *
 * The tool approval request can be approved or denied in the next tool message.
 */
type ToolApprovalRequestOutput<TOOLS extends ToolSet> = {
  type: 'tool-approval-request';
  /**
   * ID of the tool approval request.
   */
  approvalId: string;
  /**
   * Tool call that the approval request is for.
   */
  toolCall: TypedToolCall<TOOLS>;
  /**
   * Reason why the tool call requires approval.
   */
  reason?: string;
  /**
   * Flag indicating whether the tool was automatically approved or denied.
   *
   * @default false
   */
  isAutomatic?: boolean;
  /**
   * HMAC-SHA256 signature binding this approval request to its tool call.
   */
  signature?: string;
};
/**
 * Output part that indicates that a tool approval response is available.
 */
type ToolApprovalResponseOutput<TOOLS extends ToolSet> = {
  type: 'tool-approval-response';
  /**
   * ID of the tool approval.
   */
  approvalId: string;
  /**
   * Tool call that the approval response is for.
   */
  toolCall: TypedToolCall<TOOLS>;
  /**
   * Flag indicating whether the approval was granted or denied.
   */
  approved: boolean;
  /**
   * Optional reason for the approval or denial.
   */
  reason?: string;
  /**
   * Flag indicating whether the tool call is provider-executed.
   * Only provider-executed tool approval responses should be sent to the model.
   */
  providerExecuted?: boolean;
};
type StaticToolError<TOOLS extends ToolSet> = ValueOf<{ [NAME in keyof TOOLS]-?: {
  type: 'tool-error';
  toolCallId: string;
  toolName: NAME & string;
  input: InferToolInput<TOOLS[NAME]>;
  error: unknown;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  dynamic?: false | undefined;
  title?: string;
}; }>;
type DynamicToolError = {
  type: 'tool-error';
  toolCallId: string;
  toolName: string;
  input: unknown;
  error: unknown;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  dynamic: true;
  title?: string;
};
type TypedToolError<TOOLS extends ToolSet> = StaticToolError<TOOLS> | DynamicToolError;
type StaticToolResult<TOOLS extends ToolSet> = ValueOf<{ [NAME in keyof TOOLS]-?: {
  type: 'tool-result';
  toolCallId: string;
  toolName: NAME & string;
  input: InferToolInput<TOOLS[NAME]>;
  output: InferToolOutput<TOOLS[NAME]>;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  dynamic?: false | undefined;
  preliminary?: boolean;
  title?: string;
}; }>;
type DynamicToolResult = {
  type: 'tool-result';
  toolCallId: string;
  toolName: string;
  input: unknown;
  output: unknown;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  dynamic: true;
  preliminary?: boolean;
  title?: string;
};
type TypedToolResult<TOOLS extends ToolSet> = StaticToolResult<TOOLS> | DynamicToolResult;
type ContentPart<TOOLS extends ToolSet> = {
  type: 'text';
  text: string;
  citations?: Array<Citation>;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'custom';
  kind: `${string}.${string}`;
  providerMetadata?: ProviderMetadata;
} | ReasoningOutput | ReasoningFileOutput | ({
  type: 'source';
} & Source) | {
  type: 'file';
  file: GeneratedFile;
  providerMetadata?: ProviderMetadata;
} | ({
  type: 'tool-call';
} & TypedToolCall<TOOLS> & {
  providerMetadata?: ProviderMetadata;
}) | ({
  type: 'tool-result';
} & TypedToolResult<TOOLS> & {
  providerMetadata?: ProviderMetadata;
}) | ({
  type: 'tool-error';
} & TypedToolError<TOOLS> & {
  providerMetadata?: ProviderMetadata;
}) | ToolApprovalRequestOutput<TOOLS> | ToolApprovalResponseOutput<TOOLS>;
/**
 * Timing statistics for the gaps between generated output chunks.
 */
type OutputChunkTimingStats = {
  /** Shortest observed time between output chunks in milliseconds. */
  readonly min: number;
  /** 10th percentile time between output chunks in milliseconds. */
  readonly p10: number;
  /** Median time between output chunks in milliseconds. */
  readonly median: number;
  /** Average time between output chunks in milliseconds. */
  readonly avg: number;
  /** 90th percentile time between output chunks in milliseconds. */
  readonly p90: number;
  /** Longest observed time between output chunks in milliseconds. */
  readonly max: number;
};
/**
 * Performance metrics for a single step in the generation process.
 */
type StepResultPerformance = {
  /**
   * Effective number of output tokens per second over the full language model
   * response.
   *
   * Calculated as `outputTokens / requestSeconds`.
   */
  readonly effectiveOutputTokensPerSecond: number;
  /**
   * Number of output tokens per second after the first generated output chunk
   * was received.
   *
   * Only available for streaming steps.
   *
   * Calculated as `outputTokens / outputStreamSeconds`.
   */
  readonly outputTokensPerSecond: number | undefined;
  /**
   * Number of input tokens processed per second before the first generated
   * output chunk was received.
   *
   * Only available for streaming steps.
   *
   * Calculated as `inputTokens / ttftSeconds`.
   */
  readonly inputTokensPerSecond: number | undefined;
  /**
   * Effective number of input and output tokens per second over the full
   * language model response.
   *
   * Calculated as `(inputTokens + outputTokens) / requestSeconds`.
   */
  readonly effectiveTotalTokensPerSecond: number;
  /**
   * Total time spent on the step in milliseconds.
   */
  readonly stepTimeMs: number;
  /**
   * Time spent waiting for the language model response in milliseconds.
   */
  readonly responseTimeMs: number;
  /**
   * Time spent executing each client-side tool call in milliseconds, keyed by
   * tool call ID.
   */
  readonly toolExecutionMs: Readonly<Record<string, number>>;
  /**
   * Time until the first generated output chunk was received in milliseconds.
   *
   * This includes text deltas, reasoning deltas, generated files, reasoning
   * files, tool input deltas, and tool calls.
   *
   * Only available for streaming steps.
   */
  readonly timeToFirstOutputMs: number | undefined;
  /**
   * Timing statistics for the gaps between generated output chunks in
   * milliseconds.
   *
   * Only available for streaming steps with at least two generated output
   * chunks.
   */
  readonly timeBetweenOutputChunksMs?: OutputChunkTimingStats;
};
/**
 * The result of a single step in the generation process.
 */
type StepResult<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context = Context> = {
  /**
   * Unique identifier for the generation call this step belongs to.
   */
  readonly callId: string;
  /**
   * Zero-based index of this step.
   */
  readonly stepNumber: number;
  /**
   * Information about the model that produced this step.
   */
  readonly model: {
    /** The provider of the model. */
    readonly provider: string;
    /** The ID of the model. */
    readonly modelId: string;
  };
  /**
   * Tool context.
   */
  readonly toolsContext: InferToolSetContext<TOOLS>;
  /**
   * The runtime context that was used as input for the step.
   */
  readonly runtimeContext: RUNTIME_CONTEXT;
  /**
   * The content that was generated in the last step.
   */
  readonly content: Array<ContentPart<TOOLS>>;
  /**
   * The concatenation of all text parts generated in this step.
   * It is an empty string if the step contains no text parts.
   */
  readonly text: string;
  /**
   * The reasoning that was generated during the generation.
   */
  readonly reasoning: Array<ReasoningPart | ReasoningFilePart>;
  /**
   * The reasoning text that was generated during the generation.
   *
   * It is a concatenation of all reasoning parts (but excluding reasoning file parts).
   * Can be undefined if the model has only generated text.
   */
  readonly reasoningText: string | undefined;
  /**
   * The files that were generated during the generation.
   */
  readonly files: Array<GeneratedFile>;
  /**
   * The sources that were used to generate the text.
   */
  readonly sources: Array<Source>;
  /**
   * The tool calls that were made during the generation.
   */
  readonly toolCalls: Array<TypedToolCall<TOOLS>>;
  /**
   * The static tool calls that were made in the last step.
   */
  readonly staticToolCalls: Array<StaticToolCall<TOOLS>>;
  /**
   * The dynamic tool calls that were made in the last step.
   */
  readonly dynamicToolCalls: Array<DynamicToolCall>;
  /**
   * The results of the tool calls.
   */
  readonly toolResults: Array<TypedToolResult<TOOLS>>;
  /**
   * The static tool results that were made in the last step.
   */
  readonly staticToolResults: Array<StaticToolResult<TOOLS>>;
  /**
   * The dynamic tool results that were made in the last step.
   */
  readonly dynamicToolResults: Array<DynamicToolResult>;
  /**
   * The unified reason why the generation finished.
   */
  readonly finishReason: FinishReason;
  /**
   * The raw reason why the generation finished (from the provider).
   */
  readonly rawFinishReason: string | undefined;
  /**
   * The token usage of the generated text.
   */
  readonly usage: LanguageModelUsage;
  /**
   * Performance metrics for the step.
   */
  readonly performance: StepResultPerformance;
  /**
   * Warnings from the model provider (e.g. unsupported settings).
   */
  readonly warnings: CallWarning[] | undefined;
  /**
   * Additional request information.
   */
  readonly request: LanguageModelRequestMetadata;
  /**
   * Additional response information.
   */
  readonly response: LanguageModelResponseMetadata;
  /**
   * Additional provider-specific metadata. They are passed through
   * from the provider to the AI SDK and enable provider-specific
   * results that can be fully encapsulated in the provider.
   */
  readonly providerMetadata: ProviderMetadata | undefined;
  /**
   * The user messages that were sent with `experimental_steering` and added
   * to the input of this step. Undefined when the step received no steering
   * messages.
   */
  readonly experimental_steeringMessages?: Array<UserModelMessage$1>;
};
declare class DefaultStepResult<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context = Context> implements StepResult<TOOLS, RUNTIME_CONTEXT> {
  readonly callId: StepResult<TOOLS, RUNTIME_CONTEXT>['callId'];
  readonly stepNumber: StepResult<TOOLS, RUNTIME_CONTEXT>['stepNumber'];
  readonly model: StepResult<TOOLS, RUNTIME_CONTEXT>['model'];
  readonly toolsContext: StepResult<TOOLS, RUNTIME_CONTEXT>['toolsContext'];
  readonly runtimeContext: StepResult<TOOLS, RUNTIME_CONTEXT>['runtimeContext'];
  readonly content: StepResult<TOOLS, RUNTIME_CONTEXT>['content'];
  readonly finishReason: StepResult<TOOLS, RUNTIME_CONTEXT>['finishReason'];
  readonly rawFinishReason: StepResult<TOOLS, RUNTIME_CONTEXT>['rawFinishReason'];
  readonly usage: StepResult<TOOLS, RUNTIME_CONTEXT>['usage'];
  readonly performance: StepResult<TOOLS, RUNTIME_CONTEXT>['performance'];
  readonly warnings: StepResult<TOOLS, RUNTIME_CONTEXT>['warnings'];
  readonly request: StepResult<TOOLS, RUNTIME_CONTEXT>['request'];
  readonly response: StepResult<TOOLS, RUNTIME_CONTEXT>['response'];
  readonly providerMetadata: StepResult<TOOLS, RUNTIME_CONTEXT>['providerMetadata'];
  readonly experimental_steeringMessages?: StepResult<TOOLS, RUNTIME_CONTEXT>['experimental_steeringMessages'];
  constructor({ callId, stepNumber, provider, modelId, runtimeContext, toolsContext, content, finishReason, rawFinishReason, usage, performance, warnings, request, response, providerMetadata, steeringMessages }: {
    callId: StepResult<TOOLS, RUNTIME_CONTEXT>['callId'];
    stepNumber: StepResult<TOOLS, RUNTIME_CONTEXT>['stepNumber'];
    provider: StepResult<TOOLS, RUNTIME_CONTEXT>['model']['provider'];
    modelId: StepResult<TOOLS, RUNTIME_CONTEXT>['model']['modelId'];
    runtimeContext: StepResult<TOOLS, RUNTIME_CONTEXT>['runtimeContext'];
    toolsContext: StepResult<TOOLS, RUNTIME_CONTEXT>['toolsContext'];
    content: StepResult<TOOLS, RUNTIME_CONTEXT>['content'];
    finishReason: StepResult<TOOLS, RUNTIME_CONTEXT>['finishReason'];
    rawFinishReason: StepResult<TOOLS, RUNTIME_CONTEXT>['rawFinishReason'];
    usage: StepResult<TOOLS, RUNTIME_CONTEXT>['usage'];
    performance: StepResult<TOOLS, RUNTIME_CONTEXT>['performance'];
    warnings: StepResult<TOOLS, RUNTIME_CONTEXT>['warnings'];
    request: StepResult<TOOLS, RUNTIME_CONTEXT>['request'];
    response: StepResult<TOOLS, RUNTIME_CONTEXT>['response'];
    providerMetadata: StepResult<TOOLS, RUNTIME_CONTEXT>['providerMetadata'];
    steeringMessages?: Array<UserModelMessage$1>;
  });
  get text(): string;
  get reasoning(): Array<ReasoningPart | ReasoningFilePart>;
  get reasoningText(): string | undefined;
  get files(): GeneratedFile[];
  get sources(): (({
    type: 'source';
  } & {
    type: 'source';
    sourceType: 'url';
    id: string;
    url: string;
    title?: string;
    providerMetadata?: import("@ai-sdk/provider").SharedV4ProviderMetadata;
  }) | ({
    type: 'source';
  } & {
    type: 'source';
    sourceType: 'document';
    id: string;
    mediaType: string;
    title: string;
    filename?: string;
    providerMetadata?: import("@ai-sdk/provider").SharedV4ProviderMetadata;
  }))[];
  get toolCalls(): (({
    type: 'tool-call';
  } & StaticToolCall<TOOLS> & {
    providerMetadata?: ProviderMetadata;
  }) | ({
    type: 'tool-call';
  } & {
    type: 'tool-call';
    toolCallId: string;
    providerExecuted?: boolean;
    providerMetadata?: ProviderMetadata;
    toolMetadata?: import("@ai-sdk/provider").JSONObject;
  } & {
    toolName: string;
    input: unknown;
    dynamic: true;
    title?: string;
    invalid?: boolean;
    error?: unknown;
  } & {
    providerMetadata?: ProviderMetadata;
  }))[];
  get staticToolCalls(): StaticToolCall<TOOLS>[];
  get dynamicToolCalls(): DynamicToolCall[];
  get toolResults(): (({
    type: 'tool-result';
  } & DynamicToolResult & {
    providerMetadata?: ProviderMetadata;
  }) | ({
    type: 'tool-result';
  } & StaticToolResult<TOOLS> & {
    providerMetadata?: ProviderMetadata;
  }))[];
  get staticToolResults(): StaticToolResult<TOOLS>[];
  get dynamicToolResults(): DynamicToolResult[];
}
/**
 * Common model information used across callback events.
 */
type ModelInfo = {
  /** The provider identifier (e.g., 'openai', 'anthropic'). */
  readonly provider: string;
  /** The specific model identifier (e.g., 'gpt-4o'). */
  readonly modelId: string;
};
/**
 * Event passed to the `onLanguageModelCallStart` callback.
 *
 * Called immediately before the provider model call begins.
 * Unlike `onStepStart`, this only represents model invocation work.
 */
type LanguageModelCallStartEvent = ModelInfo & {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** Prepared tool definitions for the model call, if any. */
  readonly tools: ReadonlyArray<Record<string, unknown>> | undefined;
} & StandardizedPrompt & LanguageModelCallOptions;
/**
 * Event passed to the `onLanguageModelCallEnd` callback.
 *
 * Called after the model response has been normalized and parsed, but before
 * any client-side tool execution begins.
 */
type LanguageModelCallEndEvent<TOOLS extends ToolSet = ToolSet> = ModelInfo & {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** The unified reason why the model call finished. */
  readonly finishReason: FinishReason;
  /** The token usage reported by the model call. */
  readonly usage: LanguageModelUsage;
  /** The content parts produced by the model call. */
  readonly content: ReadonlyArray<ContentPart<TOOLS>>;
  /** The provider-returned response id for this model call. */
  readonly responseId: string;
  /** Optional provider-specific metadata for this model call. */
  readonly providerMetadata?: ProviderMetadata;
  /** HTTP origin reported by the provider, excluding URL credentials and path. */
  readonly request?: {
    readonly url?: string;
  };
  /** Performance metrics for the model call. */
  readonly performance: {
    /** Time spent waiting for the language model response in milliseconds. */
    readonly responseTimeMs: number;
    /**
     * Effective number of output tokens per second over the full language
     * model response.
     */
    readonly effectiveOutputTokensPerSecond: number;
    /**
     * Number of output tokens per second after the first generated output
     * chunk was received.
     *
     * Only available for streaming calls.
     */
    readonly outputTokensPerSecond: number | undefined;
    /**
     * Number of input tokens processed per second before the first generated
     * output chunk was received.
     *
     * Only available for streaming calls.
     */
    readonly inputTokensPerSecond: number | undefined;
    /**
     * Effective number of input and output tokens per second over the full
     * language model response.
     */
    readonly effectiveTotalTokensPerSecond: number;
    /**
     * Time until the first generated output chunk was received in
     * milliseconds.
     */
    readonly timeToFirstOutputMs: number | undefined;
    /**
     * Timing statistics for the gaps between generated output chunks in
     * milliseconds.
     *
     * Only available for streaming calls with at least two output chunks.
     */
    readonly timeBetweenOutputChunksMs?: OutputChunkTimingStats;
  };
};
/**
 * Callback that is set using the `onLanguageModelCallStart` option.
 *
 * Called immediately before the provider model call begins.
 * Unlike step-start callbacks, this is scoped to model work only and
 * excludes any later client-side tool execution.
 *
 * @param event - The event object containing model-call-specific inputs.
 */
type OnLanguageModelCallStartCallback = Callback<LanguageModelCallStartEvent>;
/**
 * Callback that is set using the `onLanguageModelCallEnd` option.
 *
 * Called after the model response has been normalized and parsed, but before
 * any client-side tool execution begins.
 *
 * @param event - The event object containing model-call-specific outputs.
 */
type OnLanguageModelCallEndCallback<TOOLS extends ToolSet = ToolSet> = Callback<LanguageModelCallEndEvent<TOOLS>>;
/**
 * The data types that can be used in the UI message for the UI message data parts.
 */
type UIDataTypes = Record<string, unknown>;
type UITool = {
  input: unknown;
  output: unknown | undefined;
};
/**
 * Infer the input and output types of a tool so it can be used as a UI tool.
 */
type InferUITool<TOOL extends Tool> = {
  input: InferToolInput<TOOL>;
  output: InferToolOutput<TOOL>;
};
/**
 * Infer the input and output types of a tool set so it can be used as a UI tool set.
 */
type InferUITools<TOOLS extends ToolSet> = { [NAME in keyof TOOLS & string]: InferUITool<TOOLS[NAME]>; };
type UITools = Record<string, UITool>;
/**
 * AI SDK UI Messages. They are used in the client and to communicate between the frontend and the API routes.
 */
interface UIMessage<METADATA = unknown, DATA_PARTS extends UIDataTypes = UIDataTypes, TOOLS extends UITools = UITools> {
  /**
   * A unique identifier for the message.
   */
  id: string;
  /**
   * The role of the message.
   */
  role: 'system' | 'user' | 'assistant';
  /**
   * The metadata of the message.
   */
  metadata?: METADATA;
  /**
   * The parts of the message. Use this for rendering the message in the UI.
   *
   * System messages should be avoided (set the system prompt on the server instead).
   * They can have text parts.
   *
   * User messages can have text parts and file parts.
   *
   * Assistant messages can have text, reasoning, tool invocation, and file parts.
   */
  parts: Array<UIMessagePart<DATA_PARTS, TOOLS>>;
}
type UIMessagePart<DATA_TYPES extends UIDataTypes, TOOLS extends UITools> = TextUIPart | CustomContentUIPart | ReasoningUIPart | ToolUIPart<TOOLS> | DynamicToolUIPart | SourceUrlUIPart | SourceDocumentUIPart | FileUIPart | ReasoningFileUIPart | DataUIPart<DATA_TYPES> | SteeringMessageUIPart | StepStartUIPart;
/**
 * A text part of a message.
 */
type TextUIPart = {
  type: 'text';
  /** References supporting this text, separate from retrieved sources. */
  citations?: Array<Citation>;
  /**
   * The text content.
   */
  text: string;
  /**
   * The state of the text part.
   */
  state?: 'streaming' | 'done';
  /**
   * The provider metadata.
   */
  providerMetadata?: ProviderMetadata;
};
/**
 * A provider-specific part of a message.
 */
type CustomContentUIPart = {
  type: 'custom';
  /**
   * The kind of custom content, in the format `{provider}.{provider-type}`.
   */
  kind: `${string}.${string}`;
  /**
   * The provider metadata.
   */
  providerMetadata?: ProviderMetadata;
};
/**
 * A reasoning part of a message.
 */
type ReasoningUIPart = {
  type: 'reasoning';
  /**
   * The reasoning part ID.
   */
  id?: string;
  /**
   * The reasoning text.
   */
  text: string;
  /**
   * The state of the reasoning part.
   */
  state?: 'streaming' | 'done';
  /**
   * The provider metadata.
   */
  providerMetadata?: ProviderMetadata;
};
/**
 * A source part of a message.
 */
type SourceUrlUIPart = {
  type: 'source-url';
  sourceId: string;
  url: string;
  title?: string;
  providerMetadata?: ProviderMetadata;
};
/**
 * A document source part of a message.
 */
type SourceDocumentUIPart = {
  type: 'source-document';
  sourceId: string;
  mediaType: string;
  title: string;
  filename?: string;
  providerMetadata?: ProviderMetadata;
};
/**
 * A file part of a message.
 */
type FileUIPart = {
  type: 'file';
  /**
   * Either a full IANA media type (`type/subtype`, e.g. `image/png`) or just
   * the top-level IANA segment (e.g. `image`, `audio`, `video`, `text`).
   *
   * `*`-subtype wildcards (e.g. `image/*`) are normalized as equivalent to the
   * top-level segment alone (e.g. `image`). Providers can use the helpers in
   * `@ai-sdk/provider-utils` (`isFullMediaType`, `getTopLevelMediaType`,
   * `detectMediaType`) to resolve the field according to their API
   * requirements.
   *
   * @see https://www.iana.org/assignments/media-types/media-types.xhtml
   */
  mediaType: string;
  /**
   * Optional filename of the file.
   */
  filename?: string;
  /**
   * The URL of the file.
   * It can either be a URL to a hosted file or a [Data URL](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/Data_URLs).
   */
  url: string;
  /**
   * Provider reference for files uploaded via `uploadFile`.
   * Maps provider names to provider-specific file identifiers.
   * When present, takes precedence over `url` in model messages.
   */
  providerReference?: ProviderReference;
  /**
   * The provider metadata.
   */
  providerMetadata?: ProviderMetadata;
};
/**
 * A reasoning file part of a message.
 */
type ReasoningFileUIPart = {
  type: 'reasoning-file';
  /**
   * IANA media type of the file.
   *
   * @see https://www.iana.org/assignments/media-types/media-types.xhtml
   */
  mediaType: string;
  /**
   * The URL of the file.
   * It can either be a URL to a hosted file or a [Data URL](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/Data_URLs).
   */
  url: string;
  /**
   * The provider metadata.
   */
  providerMetadata?: ProviderMetadata;
};
/**
 * Experimental. A user message that was added to the run with steering while
 * the assistant message was generated. It is placed before the output of the
 * step that received it.
 */
type SteeringMessageUIPart = {
  type: 'steering-message';
  /**
   * The id of the steering message.
   */
  id: string;
  /**
   * The content of the user message.
   */
  parts: Array<TextUIPart | FileUIPart>;
};
/**
 * A step boundary part of a message.
 */
type StepStartUIPart = {
  type: 'step-start';
  /** Preserve the model's tool history while the UI displays the latest output. */
  runningToolResults?: ToolResultPart$1[];
  lateToolCallIds?: string[];
};
type DataUIPart<DATA_TYPES extends UIDataTypes> = ValueOf<{ [NAME in keyof DATA_TYPES & string]: {
  type: `data-${NAME}`;
  id?: string;
  data: DATA_TYPES[NAME];
}; }>;
type asUITool<TOOL extends UITool | Tool> = TOOL extends Tool ? InferUITool<TOOL> : TOOL;
/**
 * Check if a message part is a data part.
 */
declare function isDataUIPart<DATA_TYPES extends UIDataTypes>(part: UIMessagePart<DATA_TYPES, UITools>): part is DataUIPart<DATA_TYPES>;
/**
 * A UI tool invocation contains all the information needed to render a tool invocation in the UI.
 * It can be derived from a tool without knowing the tool name, and can be used to define
 * UI components for the tool.
 */
type UIToolInvocation<TOOL extends UITool | Tool> = {
  /**
   * ID of the tool call.
   */
  toolCallId: string;
  title?: string;
  toolMetadata?: JSONObject;
  /**
   * Whether the tool call was executed by the provider.
   */
  providerExecuted?: boolean;
} & ({
  state: 'input-streaming';
  input?: DeepPartial<asUITool<TOOL>['input']> | undefined;
  /**
   * The raw tool input text received so far.
   *
   * This is used to continue input streaming when a message is persisted
   * and later resumed.
   */
  rawInput?: string;
  /** Encoding of `rawInput`. Defaults to JSON when omitted. */
  inputEncoding?: 'json' | 'text';
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval?: never;
} | {
  state: 'input-available';
  input: asUITool<TOOL>['input'];
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval?: never;
} | {
  state: 'approval-requested';
  input: asUITool<TOOL>['input'];
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval: {
    id: string;
    approved?: never;
    descriptor?: unknown;
    requestReason?: string;
    reason?: never;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
} | {
  state: 'approval-responded';
  input: asUITool<TOOL>['input'];
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval: {
    id: string;
    approved: boolean;
    descriptor?: unknown;
    requestReason?: string;
    reason?: string;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
} | {
  state: 'output-available';
  input: asUITool<TOOL>['input'];
  output: asUITool<TOOL>['output'];
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  resultProviderMetadata?: ProviderMetadata;
  preliminary?: boolean;
  approval?: {
    id: string;
    approved: true;
    descriptor?: unknown;
    requestReason?: string;
    reason?: string;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
} | {
  state: 'output-error';
  input: asUITool<TOOL>['input'] | undefined;
  /**
   * @deprecated Use `input` instead. This field will be removed in the next
   * major version.
   */
  rawInput?: unknown;
  output?: never;
  errorText: string;
  callProviderMetadata?: ProviderMetadata;
  resultProviderMetadata?: ProviderMetadata;
  approval?: {
    id: string;
    approved: true;
    descriptor?: unknown;
    requestReason?: string;
    reason?: string;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
} | {
  state: 'output-denied';
  input: asUITool<TOOL>['input'];
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval: {
    id: string;
    approved: false;
    descriptor?: unknown;
    requestReason?: string;
    reason?: string;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
});
type ToolUIPart<TOOLS extends UITools = UITools> = ValueOf<{ [NAME in keyof TOOLS & string]: {
  type: `tool-${NAME}`;
} & UIToolInvocation<TOOLS[NAME]>; }>;
type DynamicToolUIPart = {
  type: 'dynamic-tool';
  /**
   * `false` when a static tool part was normalized to a dynamic tool part
   * because its current tool schema was unavailable or incompatible.
   *
   * This preserves its static origin across persistence boundaries.
   */
  dynamic?: false;
  /**
   * Name of the tool that is being called.
   */
  toolName: string;
  /**
   * ID of the tool call.
   */
  toolCallId: string;
  title?: string;
  toolMetadata?: JSONObject;
  /**
   * Whether the tool call was executed by the provider.
   */
  providerExecuted?: boolean;
} & ({
  state: 'input-streaming';
  input?: unknown;
  /**
   * The raw tool input text received so far.
   *
   * This is used to continue input streaming when a message is persisted
   * and later resumed.
   */
  rawInput?: string;
  /** Encoding of `rawInput`. Defaults to JSON when omitted. */
  inputEncoding?: 'json' | 'text';
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval?: never;
} | {
  state: 'input-available';
  input: unknown;
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval?: never;
} | {
  state: 'approval-requested';
  input: unknown;
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval: {
    id: string;
    approved?: never;
    descriptor?: unknown;
    requestReason?: string;
    reason?: never;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
} | {
  state: 'approval-responded';
  input: unknown;
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval: {
    id: string;
    approved: boolean;
    descriptor?: unknown;
    requestReason?: string;
    reason?: string;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
} | {
  state: 'output-available';
  input: unknown;
  output: unknown;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  resultProviderMetadata?: ProviderMetadata;
  preliminary?: boolean;
  approval?: {
    id: string;
    approved: true;
    descriptor?: unknown;
    requestReason?: string;
    reason?: string;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
} | {
  state: 'output-error';
  input: unknown;
  output?: never;
  errorText: string;
  callProviderMetadata?: ProviderMetadata;
  resultProviderMetadata?: ProviderMetadata;
  approval?: {
    id: string;
    approved: true;
    descriptor?: unknown;
    requestReason?: string;
    reason?: string;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
} | {
  state: 'output-denied';
  input: unknown;
  output?: never;
  errorText?: never;
  callProviderMetadata?: ProviderMetadata;
  approval: {
    id: string;
    approved: false;
    descriptor?: unknown;
    requestReason?: string;
    reason?: string;
    isAutomatic?: boolean;
    signature?: string;
    inputSchemaInput?: unknown;
  };
});
/**
 * A static or dynamic tool UI part whose execution failed.
 *
 * Use `isToolOutputErrorUIPart` to identify tool output errors without
 * depending on the underlying tool state discriminator.
 */
type ToolOutputErrorUIPart<TOOLS extends UITools = UITools> = Extract<ToolUIPart<TOOLS> | DynamicToolUIPart, {
  state: 'output-error';
}>;
/**
 * Type guard to check if a message part is a text part.
 */
declare function isTextUIPart(part: UIMessagePart<UIDataTypes, UITools>): part is TextUIPart;
/**
 * Type guard to check if a message part is a custom part.
 */
declare function isCustomContentUIPart(part: UIMessagePart<UIDataTypes, UITools>): part is CustomContentUIPart;
/**
 * Type guard to check if a message part is a file part.
 */
declare function isFileUIPart(part: UIMessagePart<UIDataTypes, UITools>): part is FileUIPart;
/**
 * Type guard to check if a message part is a reasoning file part.
 */
declare function isReasoningFileUIPart(part: UIMessagePart<UIDataTypes, UITools>): part is ReasoningFileUIPart;
/**
 * Type guard to check if a message part is a reasoning part.
 */
declare function isReasoningUIPart(part: UIMessagePart<UIDataTypes, UITools>): part is ReasoningUIPart;
/**
 * Check if a message part is a static tool part.
 *
 * Static tools are tools for which the types are known at development time.
 */
declare function isStaticToolUIPart<TOOLS extends UITools>(part: UIMessagePart<UIDataTypes, TOOLS>): part is ToolUIPart<TOOLS>;
/**
 * Check if a message part is a dynamic tool part.
 *
 * Dynamic tools are tools for which the input and output types are unknown.
 */
declare function isDynamicToolUIPart(part: UIMessagePart<UIDataTypes, UITools>): part is DynamicToolUIPart;
/**
 * Check if a message part is a tool part.
 *
 * Tool parts are either static or dynamic tools.
 *
 * Use `isStaticToolUIPart` or `isDynamicToolUIPart` to check the type of the tool.
 */
declare function isToolUIPart<TOOLS extends UITools>(part: UIMessagePart<UIDataTypes, TOOLS>): part is ToolUIPart<TOOLS> | DynamicToolUIPart;
/**
 * Check if a message part is a tool output error part.
 *
 * This works for both static and dynamic tools.
 */
declare function isToolOutputErrorUIPart<TOOLS extends UITools>(part: UIMessagePart<UIDataTypes, TOOLS>): part is ToolOutputErrorUIPart<TOOLS>;
/**
 * Returns the name of the static tool.
 *
 * The possible values are the keys of the tool set.
 */
declare function getStaticToolName<TOOLS extends UITools>(part: ToolUIPart<TOOLS>): keyof TOOLS;
/**
 * Returns the name of the tool (static or dynamic).
 *
 * This function will not restrict the name to the keys of the tool set.
 * If you need to restrict the name to the keys of the tool set, use `getStaticToolName` instead.
 */
declare function getToolName(part: ToolUIPart | DynamicToolUIPart): string;
/**
 * @deprecated Use getToolName instead.
 */
declare const getToolOrDynamicToolName: typeof getToolName;
type InferUIMessageMetadata<T extends UIMessage> = T extends UIMessage<infer METADATA> ? METADATA : unknown;
type InferUIMessageData<T extends UIMessage> = T extends UIMessage<unknown, infer DATA_TYPES> ? DATA_TYPES : UIDataTypes;
type InferUIMessageTools<T extends UIMessage> = T extends UIMessage<unknown, UIDataTypes, infer TOOLS> ? TOOLS : UITools;
type InferUIMessageToolCall<UI_MESSAGE extends UIMessage> = ValueOf<{ [NAME in keyof InferUIMessageTools<UI_MESSAGE>]: ToolCall<NAME & string, InferUIMessageTools<UI_MESSAGE>[NAME] extends {
  input: infer INPUT;
} ? INPUT : never> & {
  dynamic?: false;
}; }> | (ToolCall<string, unknown> & {
  dynamic: true;
});
declare const uiMessageChunkSchema: import("@ai-sdk/provider-utils").LazySchema<UIMessageChunk<unknown, UIDataTypes>>;
type DataUIMessageChunk<DATA_TYPES extends UIDataTypes> = ValueOf<{ [NAME in keyof DATA_TYPES & string]: {
  type: `data-${NAME}`;
  id?: string;
  data: DATA_TYPES[NAME];
  transient?: boolean;
}; }>;
type UIMessageChunk<METADATA = unknown, DATA_TYPES extends UIDataTypes = UIDataTypes> = {
  type: 'text-start';
  id: string;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'text-delta';
  delta: string;
  id: string;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'text-end';
  citations?: Array<Citation>;
  id: string;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'reasoning-start';
  id: string;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'reasoning-delta';
  id: string;
  delta: string;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'reasoning-end';
  id: string;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'custom';
  kind: `${string}.${string}`;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'error';
  errorText: string;
} | {
  type: 'tool-input-available';
  toolCallId: string;
  toolName: string;
  input: unknown;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  dynamic?: boolean;
  title?: string;
} | {
  type: 'tool-input-error';
  toolCallId: string;
  toolName: string;
  input: unknown;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  dynamic?: boolean;
  errorText: string;
  title?: string;
} | {
  type: 'tool-approval-request';
  approvalId: string;
  toolCallId: string;
  approvalDescriptor?: unknown;
  inputSchemaInput?: unknown;
  reason?: string;
  isAutomatic?: boolean;
  signature?: string;
} | {
  type: 'tool-approval-response';
  approvalId: string;
  approved: boolean;
  reason?: string;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'tool-output-available';
  toolCallId: string;
  output: unknown;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  dynamic?: boolean;
  preliminary?: boolean;
} | {
  type: 'tool-output-error';
  toolCallId: string;
  errorText: string;
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  dynamic?: boolean;
} | {
  type: 'tool-output-denied';
  toolCallId: string;
} | {
  type: 'tool-input-start';
  toolCallId: string;
  toolName: string;
  /** Encoding of the input deltas. Defaults to JSON when omitted. */
  inputEncoding?: 'json' | 'text';
  providerExecuted?: boolean;
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  dynamic?: boolean;
  title?: string;
} | {
  type: 'tool-input-delta';
  toolCallId: string;
  inputTextDelta: string;
} | {
  type: 'source-url';
  sourceId: string;
  url: string;
  title?: string;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'source-document';
  sourceId: string;
  mediaType: string;
  title: string;
  filename?: string;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'file';
  filename?: string;
  url: string;
  mediaType: string;
  providerMetadata?: ProviderMetadata;
} | {
  type: 'reasoning-file';
  url: string;
  mediaType: string;
  providerMetadata?: ProviderMetadata;
} | DataUIMessageChunk<DATA_TYPES> | {
  /**
   * Experimental. A user message that was added to the run with steering.
   */
  type: 'steering-message';
  id: string;
  parts: Array<TextUIPart | FileUIPart>;
} | {
  type: 'start-step';
} | {
  type: 'finish-step';
  runningToolResults?: ToolResultPart$1[];
  lateToolCallIds?: string[];
} | {
  /**
   * Removes all message parts added during the current step.
   */
  type: 'reset-step';
} | {
  type: 'start';
  messageId?: string;
  messageMetadata?: METADATA;
} | {
  type: 'finish';
  finishReason?: FinishReason;
  messageMetadata?: METADATA;
} | {
  type: 'abort';
  reason?: string;
} | {
  type: 'message-metadata';
  messageMetadata: METADATA;
};
type InferUIMessageChunk<T extends UIMessage> = UIMessageChunk<InferUIMessageMetadata<T>, InferUIMessageData<T>>;
/**
 * The operation-level outcome of a UI message stream.
 *
 * This is separate from model finish reasons and individual stream chunks.
 * Fatal stream-processing failures override outcomes declared by the stream
 * owner.
 *
 * Consumer cancellation before an outcome is declared keeps the `unknown`
 * status and is reported separately through the end callback's `isCancelled`
 * property.
 */
type UIMessageStreamOutcome = {
  status: 'completed';
} | {
  status: 'failed';
  error?: unknown;
} | {
  status: 'aborted';
} | {
  status: 'unknown';
};
type UIMessageStreamOnEndCallback<UI_MESSAGE extends UIMessage> = (event: {
  /**
   * The updated list of UI messages.
   */
  messages: UI_MESSAGE[];
  /**
   * Indicates whether the response message is a continuation of the last original message,
   * or if a new message was created.
   */
  isContinuation: boolean;
  /**
   * Indicates whether the stream was aborted.
   */
  isAborted: boolean;
  /**
   * Indicates that the consumer cancelled the stream before an outcome was
   * declared, for example because the client disconnected.
   *
   * This property is only present when it is `true`.
   */
  isCancelled?: true;
  /**
   * The operation-level outcome of the stream. Fatal stream-processing
   * failures override outcomes declared by the stream owner.
   */
  outcome: UIMessageStreamOutcome;
  /**
   * The message that was sent to the client as a response
   * (including the original message if it was extended).
   */
  responseMessage: UI_MESSAGE;
  /**
   * The reason why the generation finished.
   */
  finishReason?: FinishReason;
}) => PromiseLike<void> | void;
/**
 * Callback that is called when a step ends during streaming.
 * This is useful for persisting intermediate UI messages during multi-step agent runs.
 */
type UIMessageStreamOnStepEndCallback<UI_MESSAGE extends UIMessage> = (event: {
  /**
   * The updated list of UI messages at the end of this step.
   */
  messages: UI_MESSAGE[];
  /**
   * Indicates whether the response message is a continuation of the last original message,
   * or if a new message was created.
   */
  isContinuation: boolean;
  /**
   * The message that was sent to the client as a response
   * (including the original message if it was extended).
   */
  responseMessage: UI_MESSAGE;
}) => PromiseLike<void> | void;
/**
 * Callback that is called when a step finishes during streaming.
 * This is useful for persisting intermediate UI messages during multi-step agent runs.
 *
 * @deprecated Use `UIMessageStreamOnStepEndCallback` instead.
 */
type UIMessageStreamOnStepFinishCallback<UI_MESSAGE extends UIMessage> = UIMessageStreamOnStepEndCallback<UI_MESSAGE>;
/**
 * Options for creating a UI message stream response.
 * Extends the standard `ResponseInit` with additional streaming options.
 */
type UIMessageStreamResponseInit = ResponseInit & {
  /**
   * Optional interval in milliseconds for sending SSE keep-alive comments.
   * When set, an opening comment is sent immediately and additional comments
   * are sent after the stream has been idle for the configured interval.
   */
  keepAliveMs?: number;
  /**
   * Optional callback to consume a copy of the SSE stream independently.
   * This is useful for logging, debugging, or processing the stream in parallel.
   * The callback receives a tee'd copy of the stream and does not block the response.
   */
  consumeSseStream?: (options: {
    stream: ReadableStream<string>;
  }) => PromiseLike<void> | void;
};
/**
 * A type that combines AsyncIterable and ReadableStream.
 * This allows a ReadableStream to be consumed using for-await-of syntax.
 */
type AsyncIterableStream<T> = AsyncIterable<T> & ReadableStream<T>;
/**
 * Wraps a ReadableStream and returns an object that is both a ReadableStream and an AsyncIterable.
 * This enables consumption of the stream using for-await-of, with proper resource cleanup on early exit or error.
 *
 * @template T The type of the stream's chunks.
 * @param source The source ReadableStream to wrap.
 * @returns An AsyncIterableStream that can be used as both a ReadableStream and an AsyncIterable.
 */
declare function createAsyncIterableStream<T>(source: ReadableStream<T>): AsyncIterableStream<T>;
type ErrorHandler = (error: unknown) => void;
/**
 * Infers the complete output type from the output specification.
 */
type InferCompleteOutput<OUTPUT extends Output> = OUTPUT extends Output<infer COMPLETE_OUTPUT> ? COMPLETE_OUTPUT : never;
/**
 * Infers the partial output type from the output specification.
 */
type InferPartialOutput<OUTPUT extends Output> = OUTPUT extends Output<any, infer PARTIAL_OUTPUT> ? PARTIAL_OUTPUT : never;
/**
 * Infers the element type from an array output specification.
 */
type InferElementOutput<OUTPUT extends Output> = OUTPUT extends Output<any, any, infer ELEMENT> ? ELEMENT : never;
/**
 * Tool output when the tool execution has been denied (for static tools).
 */
type StaticToolOutputDenied<TOOLS extends ToolSet> = ValueOf<{ [NAME in keyof TOOLS]-?: {
  type: 'tool-output-denied';
  toolCallId: string;
  toolName: NAME & string;
  providerExecuted?: boolean;
  dynamic?: false | undefined;
}; }>;
/**
 * Tool output when the tool execution has been denied.
 */
type TypedToolOutputDenied<TOOLS extends ToolSet> = StaticToolOutputDenied<TOOLS>;
/**
 * Why a steering message was not delivered:
 *
 * - `finished`: the run ended before the message could be delivered.
 * - `removed-by-prepare-step`: `prepareStep` returned messages without it.
 * - `stop-condition`: a stop condition ended the run.
 * - `waiting-for-tool-results`: the run ended to wait for tool results,
 *   e.g. a tool approval or a tool without an `execute` function.
 * - `aborted`: the run was aborted.
 * - `error`: the run failed.
 */
type SteeringNotDeliveredReason = 'finished' | 'removed-by-prepare-step' | 'stop-condition' | 'waiting-for-tool-results' | 'aborted' | 'error';
/**
 * The outcome of a steering message.
 */
type SteeringOutcome = {
  readonly type: 'delivered';
  /** The id of the steering message. */
  readonly id: string;
  /** The user message that was added to the run. */
  readonly message: UserModelMessage$1;
  /** The number of the step whose model call received the message. */
  readonly stepNumber: number;
} | {
  readonly type: 'not-delivered';
  /** The id of the steering message. */
  readonly id: string;
  /** The user message that was not added to the run. */
  readonly message: UserModelMessage$1;
  /** Why the message was not delivered. */
  readonly reason: SteeringNotDeliveredReason;
};
/**
 * Sends user messages to a running generation. Pass it to `generateText`,
 * `streamText`, or an agent call with the `experimental_steering` option.
 */
interface Steering {
  /**
   * Adds a user message to the run at the next step boundary, after the
   * current step and its tool calls are done. If the run would end because the
   * model finished its answer, it continues for another step unless a stop
   * condition is met.
   *
   * Messages that are sent before the run starts are delivered in the first
   * step. A steering object can only be used for one generation.
   *
   * @param message - The user message, or its text.
   * @param options.id - The id of the message. Sending a message again with
   * the same id returns the outcome of the first message.
   * @param options.interrupt - Cancels the current model call when it has not
   * produced any output yet, and makes it again in the same step with the
   * message. Otherwise the message is added at the next step boundary. Running
   * tools are never interrupted. A cancelled model call can still be billed by
   * the provider, and it is not included in the usage. The step is not counted
   * again, so stop conditions do not limit how often a step is redone.
   *
   * @returns The outcome of the message. It never rejects.
   */
  steer(message: string | UserModelMessage$1, options?: {
    id?: string;
    interrupt?: boolean;
  }): Promise<SteeringOutcome>;
  /**
   * Adds a user message to the run once the model has finished its current
   * task, i.e. when it gives a final answer without tool calls. The run then
   * continues with the message unless a stop condition is met. Queued
   * messages are delivered one per task, in order, after any waiting steering
   * messages.
   *
   * @param message - The user message, or its text.
   * @param options.id - The id of the message. Sending a message again with
   * the same id returns the outcome of the first message.
   *
   * @returns The outcome of the message. It never rejects.
   */
  queue(message: string | UserModelMessage$1, options?: {
    id?: string;
  }): Promise<SteeringOutcome>;
}
/**
 * The run side of a steering object.
 */
type SteeringRun = {
  hasPendingMessages(): boolean;
  /** Wake a held tool wait as soon as a user message arrives. */
  watchMessage(onMessage: () => void): () => void;
  /**
   * Moves the oldest queued message to the waiting messages for the next
   * step. Returns `false` when no message is queued.
   */
  promoteQueuedMessage(): boolean;
  /**
   * Takes the waiting messages for the next step. They are resolved by
   * `resolveTakenMessages` once the prompt of the step is known.
   */
  takeMessages(): Array<UserModelMessage$1>;
  /**
   * Resolves the taken messages as delivered when they are part of the
   * messages that are sent to the model, and returns the delivered messages
   * with their ids.
   */
  resolveTakenMessages(options: {
    stepNumber: number;
    sentMessages: ReadonlyArray<ModelMessage$1>;
  }): Array<{
    id: string;
    message: UserModelMessage$1;
  }>;
  /**
   * Watches for interrupting messages while a model call has not produced any
   * output yet. Calls `onInterrupt` at most once, right away when an
   * interrupting message is already waiting. Returns a function that stops
   * watching.
   */
  watchInterrupt(onInterrupt: () => void): () => void;
  end(reason: SteeringNotDeliveredReason): void;
};
/**
 * Creates a steering object that sends user messages to a running generation.
 *
 * @example
 * ```ts
 * const steering = experimental_createSteering();
 *
 * const result = streamText({
 *   model,
 *   tools,
 *   stopWhen: isStepCount(20),
 *   experimental_steering: steering,
 * });
 *
 * const outcome = await steering.steer('Use Paris, Texas instead.');
 * ```
 */
declare function createSteering(): Steering;
/**
 * A predicate that decides whether a tool-calling loop should stop after the
 * current step.
 *
 * A tool calling loop continues until one of the following conditions is met:
 * - The model returns a finish reason other than `tool-calls`
 * - A tool without an execute function is called
 * - A tool call needs approval
 * - One of the provided stop conditions returns `true`
 */
type StopCondition<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context = Context> = (options: {
  steps: Array<StepResult<TOOLS, RUNTIME_CONTEXT>>;
}) => PromiseLike<boolean> | boolean;
/**
 * Creates a stop condition that returns `true` when the number of completed
 * steps equals `stepCount`.
 *
 * @param stepCount - The number of steps to allow before stopping.
 */
declare function isStepCount(stepCount: number): StopCondition<any, any>;
/**
 * Creates a stop condition that never returns `true`.
 *
 * This lets the tool-calling loop continue until it reaches one of its
 * natural termination conditions.
 */
declare function isLoopFinished(): StopCondition<any, any>;
/**
 * Creates a stop condition that returns `true` when the most recent step
 * contains a tool call with any of the specified names.
 *
 * @param toolName - The names of the tools that should stop the loop.
 */
declare function hasToolCall<TOOLS extends ToolSet>(...toolName: Array<keyof TOOLS | (string & {})>): StopCondition<TOOLS, any>;
/**
 * Why a generation stopped its tool loop:
 *
 * - `model`: the model finished without tool calls that continue the loop,
 *   e.g. it gave a final answer, hit the output limit, or its call was
 *   interrupted. `finishReason` tells how the last model call finished.
 * - `stop-condition`: a `stopWhen` condition was met.
 * - `tool-without-execute`: a tool call needs a result from a tool without an
 *   `execute` function.
 * - `approval`: a tool call needs an approval.
 */
type StoppedBy = 'model' | 'stop-condition' | 'tool-without-execute' | 'approval';
type UIMessageStreamOptions<UI_MESSAGE extends UIMessage> = {
  /**
   * The original messages. If they are provided, persistence mode is assumed,
   * and a message ID is provided for the response message.
   */
  originalMessages?: UI_MESSAGE[];
  /**
   * Generate a message ID for the response message.
   *
   * If not provided, no message ID will be set for the response message (unless
   * the original messages are provided and the last message is an assistant message).
   */
  generateMessageId?: IdGenerator;
  /**
   * Called after each step is converted to UI message parts.
   * Receives the accumulated UI message for inspection or persistence.
   */
  onStepEnd?: UIMessageStreamOnStepEndCallback<UI_MESSAGE>;
  /** @deprecated Use `onStepEnd` instead. */
  onStepFinish?: UIMessageStreamOnStepFinishCallback<UI_MESSAGE>;
  onEnd?: UIMessageStreamOnEndCallback<UI_MESSAGE>;
  /**
   * @deprecated Use `onEnd` instead.
   */
  onFinish?: UIMessageStreamOnEndCallback<UI_MESSAGE>;
  /**
   * Extracts message metadata that will be sent to the client.
   *
   * Called on `start` and `finish` events.
   */
  messageMetadata?: (options: {
    part: TextStreamPart<ToolSet>;
  }) => InferUIMessageMetadata<UI_MESSAGE> | undefined;
  /**
   * Send reasoning parts to the client.
   * Default to true.
   */
  sendReasoning?: boolean;
  /**
   * Send source parts to the client.
   * Default to false.
   */
  sendSources?: boolean;
  /**
   * Send the finish event to the client.
   * Set to false if you are using additional streamText calls
   * that send additional data.
   * Default to true.
   */
  sendFinish?: boolean;
  /**
   * Send the message start event to the client.
   * Set to false if you are using additional streamText calls
   * and the message start event has already been sent.
   * Default to true.
   */
  sendStart?: boolean;
  /**
   * Process an error, e.g. to log it. Default to `() => 'An error occurred.'`.
   *
   * This callback handles stream errors. It also handles failed tool calls
   * (tool execution errors and invalid tool calls) when `redactToolErrors` is
   * enabled, which is the default when this callback is provided.
   *
   * Tool execution errors marked `providerExecuted: true` bypass this callback.
   * Their strings pass through unchanged; other values are JSON-stringified to
   * preserve provider error data for model-message round trips and harness
   * runtime error messages. Invalid tool calls of provider-executed tools
   * always use it.
   *
   * @returns error message to include in the data stream.
   */
  onError?: (error: unknown) => string;
  /**
   * Replace the error text of failed tool calls (tool execution errors and
   * invalid tool calls) with the result of `onError`.
   *
   * By default, the client receives the same error text as the model. The UI
   * messages are sent back to the model on the next request, so a different
   * text changes the message history that the model's reasoning and answers
   * are based on. Some models reject such a history, for example Anthropic
   * models with preserved thinking. To keep error details away from the model
   * and the client, throw a safe error from the tool's `execute` function.
   *
   * Default to `true` when `onError` is provided, so that an existing
   * `onError` keeps handling tool errors, and to `false` otherwise.
   */
  redactToolErrors?: boolean;
};
type ConsumeStreamOptions = {
  onError?: ErrorHandler;
};
/**
 * A result object for accessing different stream types and additional information.
 */
interface StreamTextResult<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context, OUTPUT extends Output> {
  /**
   * The content that was generated in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly content: PromiseLike<Array<ContentPart<TOOLS>>>;
  /**
   * The full text that has been generated by the final step.
   *
   * Automatically consumes the stream.
   */
  readonly text: PromiseLike<string>;
  /**
   * The full reasoning that the model has generated.
   *
   * Automatically consumes the stream.
   *
   * @deprecated Use `finalStep.reasoning` instead.
   */
  readonly reasoning: PromiseLike<Array<ReasoningOutput | ReasoningFileOutput>>;
  /**
   * The reasoning that has been generated by the last step.
   *
   * Automatically consumes the stream.
   *
   * @deprecated Use `finalStep.reasoningText` instead.
   */
  readonly reasoningText: PromiseLike<string | undefined>;
  /**
   * Files that have been generated by the model in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly files: PromiseLike<GeneratedFile[]>;
  /**
   * Sources that have been used as references in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly sources: PromiseLike<Source[]>;
  /**
   * The tool calls that have been executed in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly toolCalls: PromiseLike<TypedToolCall<TOOLS>[]>;
  /**
   * The static tool calls that have been executed in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly staticToolCalls: PromiseLike<StaticToolCall<TOOLS>[]>;
  /**
   * The dynamic tool calls that have been executed in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly dynamicToolCalls: PromiseLike<DynamicToolCall[]>;
  /**
   * The static tool results that have been generated in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly staticToolResults: PromiseLike<StaticToolResult<TOOLS>[]>;
  /**
   * The dynamic tool results that have been generated in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly dynamicToolResults: PromiseLike<DynamicToolResult[]>;
  /**
   * The tool results that have been generated in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly toolResults: PromiseLike<TypedToolResult<TOOLS>[]>;
  /**
   * The unified finish reason why the generation finished. Taken from the last step.
   *
   * Automatically consumes the stream.
   */
  readonly finishReason: PromiseLike<FinishReason>;
  /**
   * The raw reason why the generation finished (from the provider). Taken from the last step.
   *
   * Automatically consumes the stream.
   */
  readonly rawFinishReason: PromiseLike<string | undefined>;
  /**
   * Why the generation stopped its tool loop. Unlike `finishReason`, which
   * describes the last model call, it tells whether the model, a stop
   * condition, a tool without an `execute` function, or a tool approval ended
   * the loop. `streamText` and `ToolLoopAgent` always set it. Like
   * `finishReason`, it rejects when the stream is aborted.
   *
   * Automatically consumes the stream.
   */
  readonly stoppedBy?: PromiseLike<StoppedBy | undefined>;
  /**
   * The total token usage of the generated response.
   * When there are multiple steps, the usage is the sum of all step usages.
   *
   * Automatically consumes the stream.
   */
  readonly usage: PromiseLike<LanguageModelUsage>;
  /**
   * The total token usage of the generated response.
   * When there are multiple steps, the usage is the sum of all step usages.
   *
   * Automatically consumes the stream.
   *
   * @deprecated Use `usage` instead.
   */
  readonly totalUsage: PromiseLike<LanguageModelUsage>;
  /**
   * Warnings from the model provider (e.g. unsupported settings) in all steps.
   *
   * Automatically consumes the stream.
   */
  readonly warnings: PromiseLike<CallWarning[] | undefined>;
  /**
   * Details for all steps.
   * You can use this to get information about intermediate steps,
   * such as the tool calls or the response headers.
   *
   * Automatically consumes the stream.
   */
  readonly steps: PromiseLike<Array<StepResult<TOOLS, RUNTIME_CONTEXT>>>;
  /**
   * The final step. This is a shortcut for `steps.at(-1)`.
   *
   * Automatically consumes the stream.
   */
  readonly finalStep: PromiseLike<StepResult<TOOLS, RUNTIME_CONTEXT>>;
  /**
   * Additional request information from the last step.
   *
   * Automatically consumes the stream.
   *
   * @deprecated Use `finalStep.request` instead.
   */
  readonly request: PromiseLike<LanguageModelRequestMetadata>;
  /**
   * Additional response information from the last step.
   *
   * Automatically consumes the stream.
   *
   * @deprecated Use `finalStep.response` instead.
   */
  readonly response: PromiseLike<LanguageModelResponseMetadata>;
  /**
   * The accumulated response messages of all steps that were generated during the call.
   *
   * Automatically consumes the stream.
   */
  readonly responseMessages: PromiseLike<Array<ResponseMessage>>;
  /**
   * Additional provider-specific metadata from the last step.
   * Metadata is passed through from the provider to the AI SDK and
   * enables provider-specific results that can be fully encapsulated in the provider.
   *
   * @deprecated Use `finalStep.providerMetadata` instead.
   */
  readonly providerMetadata: PromiseLike<ProviderMetadata | undefined>;
  /**
   * A text stream that returns only the generated text deltas. You can use it
   * as either an AsyncIterable or a ReadableStream. Error parts are not
   * surfaced in this stream. Use the `onError` callback or `stream` to observe
   * them.
   */
  readonly textStream: AsyncIterableStream<string>;
  /**
   * A stream with all events, including text deltas, tool calls, tool results, and
   * errors.
   * You can use it as either an AsyncIterable or a ReadableStream.
   * Only errors that stop the stream, such as network errors, are thrown.
   */
  readonly stream: AsyncIterableStream<TextStreamPart<TOOLS>>;
  /**
   * A stream with all events, including text deltas, tool calls, tool results, and
   * errors.
   * You can use it as either an AsyncIterable or a ReadableStream.
   * Only errors that stop the stream, such as network errors, are thrown.
   *
   * @deprecated Use `stream` instead.
   */
  readonly fullStream: AsyncIterableStream<TextStreamPart<TOOLS>>;
  /**
   * A stream of partial outputs. It uses the `output` specification.
   *
   * @deprecated Use `partialOutputStream` instead.
   */
  readonly experimental_partialOutputStream: AsyncIterableStream<InferPartialOutput<OUTPUT>>;
  /**
   * A stream of partial parsed outputs. It uses the `output` specification.
   */
  readonly partialOutputStream: AsyncIterableStream<InferPartialOutput<OUTPUT>>;
  /**
   * A stream of individual array elements as they complete.
   * Only available when using `output: Output.array()`.
   */
  readonly elementStream: AsyncIterableStream<InferElementOutput<OUTPUT>>;
  /**
   * The complete parsed output. It uses the `output` specification.
   */
  readonly output: PromiseLike<InferCompleteOutput<OUTPUT>>;
  /**
   * Consumes the stream without processing the parts.
   * This is useful to force the stream to finish.
   * It effectively removes the backpressure and allows the stream to finish,
   * triggering the `onEnd` callback and the promise resolution.
   *
   * If an error occurs, it is passed to the optional `onError` callback.
   */
  consumeStream(options?: ConsumeStreamOptions): PromiseLike<void>;
  /**
   * Converts the result to a UI message stream.
   *
   * @returns A UI message stream.
   *
   * @deprecated Use the standalone `toUIMessageStream` helper from
   *   `'ai'` with `result.stream` instead. This method will be removed
   *   in the next major release.
   */
  toUIMessageStream<UI_MESSAGE extends UIMessage>(options?: UIMessageStreamOptions<UI_MESSAGE>): AsyncIterableStream<InferUIMessageChunk<UI_MESSAGE>>;
  /**
   * Writes UI message stream output to a Node.js response-like object.
   *
   * @deprecated Use the standalone `toUIMessageStream` and
   *   `pipeUIMessageStreamToResponse` helpers from `'ai'` with `result.stream`
   *   instead. This method will be removed in the next major release.
   */
  pipeUIMessageStreamToResponse<UI_MESSAGE extends UIMessage>(response: ServerResponse, options?: UIMessageStreamResponseInit & UIMessageStreamOptions<UI_MESSAGE>): Promise<void>;
  /**
   * Writes text delta output to a Node.js response-like object.
   * It sets a `Content-Type` header to `text/plain; charset=utf-8` and
   * writes each text delta as a separate chunk.
   *
   * @param response A Node.js response-like object (ServerResponse).
   * @param init Optional headers, status code, and status text.
   *
   * @deprecated Use the standalone `toTextStream` and
   *   `pipeTextStreamToResponse` helpers from `'ai'` with `result.stream`
   *   instead. This method will be removed in the next major release.
   */
  pipeTextStreamToResponse(response: ServerResponse, init?: ResponseInit): Promise<void>;
  /**
   * Converts the result to a streamed response object with a stream data part stream.
   *
   * @returns A response object.
   *
   * @deprecated Use the standalone `toUIMessageStream` and
   *   `createUIMessageStreamResponse` helpers from `'ai'` with `result.stream`
   *   instead. This method will be removed in the next major release.
   */
  toUIMessageStreamResponse<UI_MESSAGE extends UIMessage>(options?: UIMessageStreamResponseInit & UIMessageStreamOptions<UI_MESSAGE>): Response;
  /**
   * Creates a simple text stream response.
   * Each text delta is encoded as UTF-8 and sent as a separate chunk.
   * Non-text-delta events are ignored.
   * @param init Optional headers, status code, and status text.
   *
   * @deprecated Use the standalone `toTextStream` and `createTextStreamResponse`
   *   helpers from `'ai'` with `result.stream` instead. This method will be
   *   removed in the next major release.
   */
  toTextStreamResponse(init?: ResponseInit): Response;
}
type TextStreamTextDeltaPart = {
  type: 'text-delta';
  id: string;
  providerMetadata?: ProviderMetadata;
  text: string;
};
type TextStreamTextStartPart = {
  type: 'text-start';
  id: string;
  providerMetadata?: ProviderMetadata;
};
type TextStreamTextEndPart = {
  type: 'text-end';
  citations?: Array<Citation>;
  id: string;
  providerMetadata?: ProviderMetadata;
};
type TextStreamReasoningStartPart = {
  type: 'reasoning-start';
  id: string;
  providerMetadata?: ProviderMetadata;
};
type TextStreamReasoningEndPart = {
  type: 'reasoning-end';
  id: string;
  providerMetadata?: ProviderMetadata;
};
type TextStreamReasoningDeltaPart = {
  type: 'reasoning-delta';
  providerMetadata?: ProviderMetadata;
  id: string;
  text: string;
};
type TextStreamCustomPart = {
  type: 'custom';
  kind: `${string}.${string}`;
  providerMetadata?: ProviderMetadata;
};
type TextStreamToolInputStartPart = {
  type: 'tool-input-start';
  id: string;
  toolName: string;
  /** Encoding of the input deltas. Defaults to JSON when omitted. */
  inputEncoding?: 'json' | 'text';
  providerMetadata?: ProviderMetadata;
  toolMetadata?: JSONObject;
  providerExecuted?: boolean;
  dynamic?: boolean;
  title?: string;
};
type TextStreamToolInputEndPart = {
  type: 'tool-input-end';
  id: string;
  providerMetadata?: ProviderMetadata;
};
type TextStreamToolInputDeltaPart = {
  type: 'tool-input-delta';
  id: string;
  delta: string;
  providerMetadata?: ProviderMetadata;
};
type TextStreamSourcePart = {
  type: 'source';
} & Source;
type TextStreamFilePart = {
  type: 'file';
  file: GeneratedFile;
  providerMetadata?: ProviderMetadata;
};
type TextStreamReasoningFilePart = {
  type: 'reasoning-file';
  file: GeneratedFile;
  providerMetadata?: ProviderMetadata;
};
type TextStreamToolCallPart<TOOLS extends ToolSet> = {
  type: 'tool-call';
} & TypedToolCall<TOOLS>;
type TextStreamToolResultPart<TOOLS extends ToolSet> = {
  type: 'tool-result';
} & TypedToolResult<TOOLS>;
type TextStreamToolErrorPart<TOOLS extends ToolSet> = {
  type: 'tool-error';
} & TypedToolError<TOOLS>;
type TextStreamToolOutputDeniedPart<TOOLS extends ToolSet> = {
  type: 'tool-output-denied';
} & StaticToolOutputDenied<TOOLS>;
type TextStreamToolApprovalRequestPart<TOOLS extends ToolSet> = ToolApprovalRequestOutput<TOOLS>;
type TextStreamToolApprovalResponsePart<TOOLS extends ToolSet> = ToolApprovalResponseOutput<TOOLS>;
/**
 * Experimental. A steering message that was added to the run before the step
 * with the given number. Streamed before the output of that step.
 */
type TextStreamSteeringMessagePart = {
  type: 'steering-message';
  /** The id of the steering message. */
  id: string;
  /** The user message that was added to the run. */
  message: UserModelMessage$1;
  /** The number of the step whose model call received the message. */
  stepNumber: number;
};
type TextStreamStartStepPart = {
  type: 'start-step';
  request: LanguageModelRequestMetadata;
  warnings: CallWarning[];
};
type TextStreamResetStepPart = {
  type: 'reset-step';
};
type TextStreamFinishStepPart = {
  type: 'finish-step';
  /** Acknowledgements sent to the model for tools that are still running. */
  runningToolResults?: ToolResultPart$1[];
  /** Client tool calls from earlier steps whose results arrived in this step. */
  lateToolCallIds?: string[];
  response: Omit<LanguageModelResponseMetadata, 'messages' | 'body'>;
  usage: LanguageModelUsage;
  performance: StepResultPerformance;
  finishReason: FinishReason;
  rawFinishReason: string | undefined;
  providerMetadata: ProviderMetadata | undefined;
};
type TextStreamStartPart = {
  type: 'start';
};
type TextStreamFinishPart = {
  type: 'finish';
  finishReason: FinishReason;
  rawFinishReason: string | undefined;
  /**
   * Why the generation stopped its tool loop. `streamText` and
   * `ToolLoopAgent` always set it.
   */
  stoppedBy?: StoppedBy;
  totalUsage: LanguageModelUsage;
};
type TextStreamAbortPart = {
  type: 'abort';
  reason?: string;
};
type TextStreamErrorPart = {
  type: 'error';
  error: unknown;
};
type TextStreamRawPart = {
  type: 'raw';
  rawValue: unknown;
};
type TextStreamPingPart = {
  type: 'ping';
};
type TextStreamPart<TOOLS extends ToolSet> = TextStreamTextStartPart | TextStreamTextEndPart | TextStreamTextDeltaPart | TextStreamReasoningStartPart | TextStreamReasoningEndPart | TextStreamReasoningDeltaPart | TextStreamCustomPart | TextStreamToolInputStartPart | TextStreamToolInputEndPart | TextStreamToolInputDeltaPart | TextStreamSourcePart | TextStreamFilePart | TextStreamReasoningFilePart | TextStreamToolCallPart<TOOLS> | TextStreamToolResultPart<TOOLS> | TextStreamToolErrorPart<TOOLS> | TextStreamToolOutputDeniedPart<TOOLS> | TextStreamToolApprovalRequestPart<TOOLS> | TextStreamToolApprovalResponsePart<TOOLS> | TextStreamSteeringMessagePart | TextStreamStartStepPart | TextStreamResetStepPart | TextStreamFinishStepPart | TextStreamStartPart | TextStreamFinishPart | TextStreamAbortPart | TextStreamErrorPart | TextStreamPingPart | TextStreamRawPart;
/** A single-consumer view of a text generation, without replay or final content getters. */
type StreamTextSingleConsumerResult<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context, OUTPUT extends Output> = Pick<StreamTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>, 'textStream' | 'stream' | 'fullStream' | 'partialOutputStream' | 'elementStream' | 'totalUsage' | 'usage' | 'finishReason' | 'rawFinishReason' | 'consumeStream' | 'toUIMessageStream' | 'toUIMessageStreamResponse' | 'toTextStreamResponse' | 'pipeUIMessageStreamToResponse' | 'pipeTextStreamToResponse'>;
/**
 * Tool names that define the order in which tools are sent to the provider.
 *
 * Tool names are object keys at runtime, so the type is restricted to the
 * string keys of the configured tool set. The list can be partial; tools not
 * listed in `toolOrder` are sent after the listed tools, sorted alphabetically.
 */
type ToolOrder<TOOLS extends ToolSet> = ReadonlyArray<keyof TOOLS & string> | undefined;
/**
 * Function that you can use to provide different settings for a step.
 *
 * @param options - The options for the step.
 * @param options.steps - The steps that have been executed so far.
 * @param options.stepNumber - The number of the step that is being executed.
 * @param options.model - The model that is being used.
 * @param options.instructions - The instructions that will be sent to the model for the current step.
 * @param options.initialInstructions - The initial instructions that were passed into generateText or streamText.
 * @param options.messages - The messages that will be sent to the model for the current step. If you return a `messages` override, those messages carry forward to later steps.
 * @param options.initialMessages - The initial messages that were passed into generateText or streamText.
 * @param options.responseMessages - The response messages that have been accumulated from previous steps.
 * @param options.experimental_steeringMessages - The steering messages that were added to `messages` for the current step.
 * @param options.runtimeContext - The user-defined runtime context.
 *
 * @returns An object that contains the settings for the step.
 * If you return undefined (or for undefined settings), the settings from the outer level will be used.
 */
type PrepareStepFunction<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context = Context> = (options: {
  /**
   * The steps that have been executed so far.
   */
  steps: Array<StepResult<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>>;
  /**
   * The number of the step that is being executed.
   */
  stepNumber: number;
  /**
   * The model instance that is being used for this step.
   */
  model: LanguageModel;
  /**
   * The instructions that will be sent to the model for the current step.
   */
  instructions: Instructions | undefined;
  /**
   * The initial instructions that were passed into generateText or streamText.
   */
  initialInstructions: Instructions | undefined;
  /**
   * The messages that will be sent to the model for the current step.
   * If you return a `messages` override, those messages carry forward to later steps.
   */
  messages: Array<ModelMessage$1>;
  /**
   * The initial messages that were passed into generateText or streamText.
   */
  initialMessages: Array<ModelMessage$1>;
  /**
   * The response messages that have been accumulated from all previous steps.
   */
  responseMessages: Array<ResponseMessage>;
  /**
   * The user messages that were sent with `experimental_steering` and added to
   * `messages` for the current step. Undefined when the step received no
   * steering messages. `messages` already contains them. If you return a
   * `messages` override that is rebuilt from other fields, e.g.
   * `initialMessages` and `responseMessages`, add them back together with the
   * steering messages of previous steps from `steps`.
   */
  experimental_steeringMessages?: Array<UserModelMessage$1>;
  /**
   * Tool context.
   */
  toolsContext: InferToolSetContext<TOOLS>;
  /**
   * User-defined runtime context.
   */
  runtimeContext: RUNTIME_CONTEXT;
  /**
   * The sandbox environment that the step is operating in.
   */
  experimental_sandbox?: Experimental_SandboxSession;
}) => PromiseLike<PrepareStepResult<TOOLS, RUNTIME_CONTEXT>> | PrepareStepResult<TOOLS, RUNTIME_CONTEXT>;
/**
 * The result type returned by a {@link PrepareStepFunction},
 * allowing per-step overrides of model call settings, model, tools,
 * instructions, or messages.
 *
 * Model call setting overrides apply only to the current step. Undefined
 * settings fall back to the outer call settings.
 */
type PrepareStepResult<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context = Context> = ({
  /**
   * Optionally override which LanguageModel instance is used for this step.
   */
  model?: LanguageModel;
  /**
   * Optionally set which tool the model must call, or provide tool call configuration
   * for this step.
   */
  toolChoice?: ToolChoice<NoInfer<TOOLS>>;
  /**
   * If provided, only these tools are enabled/available for this step.
   */
  activeTools?: ActiveTools<NoInfer<TOOLS>>;
  /**
   * Optionally override the order in which tools are sent to the provider
   * for this step.
   */
  toolOrder?: ToolOrder<NoInfer<TOOLS>>;
  /**
   * Optionally override the instructions sent to the model for this step.
   * The override carries forward to later steps.
   */
  instructions?: Instructions;
  /**
   * Optionally override the instructions sent to the model for this step.
   *
   * @deprecated Use `instructions` instead.
   */
  system?: Instructions;
  /**
   * Optionally override the full set of messages sent to the model
   * for this step. The override carries forward to later steps.
   */
  messages?: Array<ModelMessage$1>;
  /**
   * Tool context.
   *
   * Changing the toolsContext will affect the toolsContext in this step
   * and all subsequent steps.
   *
   * The toolsContext is passed into tool execution.
   */
  toolsContext?: InferToolSetContext<TOOLS>;
  /**
   * Runtime context.
   *
   * Changing the runtimeContext will affect the runtimeContext in this step
   * and all subsequent steps.
   */
  runtimeContext?: RUNTIME_CONTEXT;
  /**
   * The sandbox environment that the step is operating in.
   *
   * Changing the sandbox will affect tool execution in this step only.
   */
  experimental_sandbox?: Experimental_SandboxSession;
  /**
   * Additional provider-specific options for this step.
   *
   * Can be used to pass provider-specific configuration such as
   * container IDs for Anthropic's code execution.
   */
  providerOptions?: ProviderOptions;
} & LanguageModelCallOptions) | undefined;
/**
 * The approval status of a tool configuration. This can be one of the following:
 *
 * - 'not-applicable': The tool does not require approval.
 * - 'approved': The tool is automatically approved.
 * - 'denied': The tool is automatically denied.
 * - 'user-approval': The tool requires user approval.
 *
 * In addition to the string statuses, you can also use object statuses with a reason property.
 * For approved and denied statuses, the reason is emitted on the approval response.
 * For user-approval statuses, the reason is emitted on the approval request so it can be shown to the approver.
 *
 * `undefined` is treated as the `not-applicable` status.
 */
type ToolApprovalStatus = undefined | 'not-applicable' | 'approved' | 'denied' | 'user-approval' | {
  type: 'not-applicable';
  reason?: never;
} | {
  type: 'approved';
  reason?: string;
} | {
  type: 'denied';
  reason?: string;
} | {
  type: 'user-approval';
  reason?: string;
};
/**
 * Function that is called to determine if the tool needs approval before it can be executed.
 *
 * Return `undefined` for the same effect as the `not-applicable` status.
 */
type SingleToolApprovalFunction<INPUT, TOOL_CONTEXT extends Context | unknown | never, RUNTIME_CONTEXT extends Context | unknown | never> = (input: INPUT, options: Omit<ToolExecutionOptions<TOOL_CONTEXT>, 'abortSignal' | 'context'> & {
  toolContext: TOOL_CONTEXT;
  runtimeContext: RUNTIME_CONTEXT;
}) => MaybePromiseLike<ToolApprovalStatus>;
/**
 * Function that is called to determine if a tool call needs approval before it can be executed.
 *
 * Return `undefined` for the same effect as the `not-applicable` status.
 */
type GenericToolApprovalFunction<TOOLS extends ToolSet, TOOLS_CONTEXT extends InferToolSetContext<TOOLS>, RUNTIME_CONTEXT extends Context | unknown | never> = (options: {
  /**
   * The tool call that needs approval.
   */
  toolCall: TypedToolCall<TOOLS>;
  /**
   * All tools that are available for the model to call.
   */
  tools: TOOLS | undefined;
  /**
   * Tool context for all tools that are available for the model to call.
   */
  toolsContext: TOOLS_CONTEXT;
  /**
   * Runtime context.
   */
  runtimeContext: RUNTIME_CONTEXT;
  /**
   * Messages that were sent to the language model to initiate the response that contained the tool call.
   * The messages **do not** include the system prompt nor the assistant response that contained the tool call.
   */
  messages: ModelMessage$1[];
}) => MaybePromiseLike<ToolApprovalStatus>;
/**
 * Configure whether individual tools require approval before they can run.
 *
 * You can either use a generic function that is called for all tool calls,
 * or you can use a per-tool function.
 *
 * For the per-tool functions, each tool can be assigned either an approval status
 * or a function that produces an approval status at runtime.
 *
 * The approval status can be one of the following:
 * - 'not-applicable': The tool does not require approval.
 * - 'approved': The tool is automatically approved.
 * - 'denied': The tool is automatically denied.
 * - 'user-approval': The tool requires user approval.
 *
 * In addition to the string statuses, you can also use object statuses with a reason property.
 * For approved and denied statuses, the reason is emitted on the approval response.
 * For user-approval statuses, the reason is emitted on the approval request so it can be shown to the approver.
 */
type ToolApprovalConfiguration<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context | unknown | never> = GenericToolApprovalFunction<TOOLS, InferToolSetContext<TOOLS>, RUNTIME_CONTEXT> | { [key in keyof TOOLS]?: ToolApprovalStatus | SingleToolApprovalFunction<InferToolInput<TOOLS[key]>, InferToolContext<TOOLS[key]>, RUNTIME_CONTEXT>; };
type ToolCallerName<TOOLS extends ToolSet> = { [NAME in keyof TOOLS]: TOOLS[NAME] extends Experimental_ToolCallerTool ? NAME : never; }[keyof TOOLS] & string;
type Experimental_ToolCallers<TOOLS extends ToolSet> = { [NAME in keyof TOOLS]?: ReadonlyArray<'AI_SDK_DIRECT_TOOL_CALL' | ToolCallerName<TOOLS>>; };
type ResolvedToolCallers = Record<string, ReadonlyArray<string>>;
declare const symbol$3: unique symbol;
declare class InvalidToolInputError extends AISDKError {
  private readonly [symbol$3];
  readonly toolName: string;
  readonly toolInput: string;
  constructor({ toolInput, toolName, cause, message }: {
    message?: string;
    toolInput: string;
    toolName: string;
    cause: unknown;
  });
  static isInstance(error: unknown): error is InvalidToolInputError;
}
declare const symbol$2: unique symbol;
declare class NoSuchToolError extends AISDKError {
  private readonly [symbol$2];
  readonly toolName: string;
  readonly availableTools: string[] | undefined;
  constructor({ toolName, availableTools, message }: {
    toolName: string;
    availableTools?: string[] | undefined;
    message?: string;
  });
  static isInstance(error: unknown): error is NoSuchToolError;
}
/**
 * A function that attempts to repair a tool call that failed to parse.
 *
 * It receives the error and the context as arguments and returns the repair
 * tool call JSON as text.
 *
 * @param options.instructions - The instructions provided to the model.
 * @param options.system - The instructions provided to the model.
 * @param options.messages - The messages in the current generation step.
 * @param options.toolCall - The tool call that failed to parse.
 * @param options.tools - The tools that are available.
 * @param options.inputSchema - A function that returns the JSON Schema for a tool.
 * @param options.error - The error that occurred while parsing the tool call.
 * @param options.abortSignal - An optional signal for cancelling the repair.
 */
type ToolCallRepairFunction<TOOLS extends ToolSet> = (options: {
  instructions: Instructions | undefined;
  /**
   * @deprecated Use `instructions` instead.
   */
  system: Instructions | undefined;
  messages: ModelMessage[];
  toolCall: LanguageModelV4ToolCall;
  tools: TOOLS;
  inputSchema: (options: {
    toolName: string;
  }) => PromiseLike<JSONSchema7$1>;
  error: NoSuchToolError | InvalidToolInputError;
  abortSignal?: AbortSignal;
}) => Promise<LanguageModelV4ToolCall | null>;
type ToolOutput<TOOLS extends ToolSet> = TypedToolResult<TOOLS> | TypedToolError<TOOLS>;
/**
 * Resolves a single tool's context type, falling back to `undefined` when the
 * tool does not declare a `contextSchema`.
 */
type ToolContextFor<TOOL extends ToolSet[keyof ToolSet]> = [InferToolContext<TOOL>] extends [never] ? undefined : InferToolContext<TOOL>;
type BaseToolExecutionStartFields = {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /**
   * Messages that were sent to the language model to initiate the response that contained the tool call.
   * The messages **do not** include the system prompt nor the assistant response that contained the tool call.
   */
  readonly messages: ModelMessage$1[];
};
/**
 * Precise start event union for statically known tools.
 *
 * Each union member ties a specific `toolCall.toolName` to that tool's
 * validated `toolContext` type.
 */
type StaticToolExecutionStartEvent<TOOLS extends ToolSet> = ValueOf<{ [NAME in keyof TOOLS]-?: BaseToolExecutionStartFields & {
  readonly toolCall: Extract<StaticToolCall<TOOLS>, {
    toolName: NAME;
  }>;
  readonly toolContext: ToolContextFor<TOOLS[NAME]>;
}; }>;
/**
 * Start event shape for dynamic or untyped tool calls.
 */
type DynamicToolExecutionStartEvent = BaseToolExecutionStartFields & {
  readonly toolCall: DynamicToolCall;
  readonly toolContext: unknown;
};
/**
 * Broad start event shape used for the default `ToolSet` specialization.
 *
 * This keeps generic collectors ergonomic when the caller is not working with
 * a concrete tool set and therefore cannot benefit from per-tool narrowing.
 */
type WidenedToolExecutionStartEvent = BaseToolExecutionStartFields & {
  readonly toolCall: StaticToolCall<ToolSet> | DynamicToolCall;
  readonly toolContext: unknown;
};
/**
 * Event passed to the `onToolExecutionStart` callback.
 *
 * Called when a tool execution begins, before the tool's `execute` function is invoked.
 */
type ToolExecutionStartEvent<TOOLS extends ToolSet = ToolSet> = [ToolSet] extends [TOOLS] ? WidenedToolExecutionStartEvent : StaticToolExecutionStartEvent<TOOLS> | DynamicToolExecutionStartEvent;
type BaseToolExecutionEndFields = {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** Execution time of the tool call in milliseconds. */
  readonly toolExecutionMs: number;
  /**
   * Messages that were sent to the language model to initiate the response that contained the tool call.
   * The messages **do not** include the system prompt nor the assistant response that contained the tool call.
   */
  readonly messages: ModelMessage$1[];
};
/**
 * Precise end event union for statically known tools.
 *
 * Each union member preserves the link between `toolCall.toolName`, the
 * corresponding validated `toolContext`, and the tool execution result.
 */
type StaticToolExecutionEndEvent<TOOLS extends ToolSet> = ValueOf<{ [NAME in keyof TOOLS]-?: BaseToolExecutionEndFields & {
  readonly toolCall: Extract<StaticToolCall<TOOLS>, {
    toolName: NAME;
  }>;
  readonly toolContext: ToolContextFor<TOOLS[NAME]>;
  readonly toolOutput: ToolOutput<TOOLS>;
}; }>;
/**
 * End event shape for dynamic or untyped tool calls.
 */
type DynamicToolExecutionEndEvent<TOOLS extends ToolSet> = BaseToolExecutionEndFields & {
  readonly toolCall: DynamicToolCall;
  readonly toolContext: unknown;
  readonly toolOutput: ToolOutput<TOOLS>;
};
/**
 * Broad end event shape used for the default `ToolSet` specialization.
 *
 * This provides an assignable catch-all event type for generic consumers while
 * the concrete-tool specialization retains full per-tool narrowing.
 */
type WidenedToolExecutionEndEvent = BaseToolExecutionEndFields & {
  readonly toolCall: StaticToolCall<ToolSet> | DynamicToolCall;
  readonly toolContext: unknown;
  readonly toolOutput: ToolOutput<ToolSet>;
};
/**
 * Event passed to the `onToolExecutionEnd` callback.
 *
 * Called when a tool execution completes, either successfully or with an error.
 * Uses the `toolOutput.type` discriminator to distinguish success and error.
 */
type ToolExecutionEndEvent<TOOLS extends ToolSet = ToolSet> = [ToolSet] extends [TOOLS] ? WidenedToolExecutionEndEvent : StaticToolExecutionEndEvent<TOOLS> | DynamicToolExecutionEndEvent<TOOLS>;
/**
 * Callback that is set using the `onToolExecutionStart` option.
 *
 * Called when a tool execution begins, before the tool's `execute` function is invoked.
 * Use this for logging tool invocations, tracking tool usage, or pre-execution validation.
 *
 * @param event - The event object containing tool call information.
 */
type OnToolExecutionStartCallback<TOOLS extends ToolSet = ToolSet> = Callback<ToolExecutionStartEvent<TOOLS>>;
/**
 * Callback that is set using the `onToolExecutionEnd` option.
 *
 * Called when a tool execution completes, either successfully or with an error.
 * Use this for logging tool results, tracking execution time, or error handling.
 *
 * The event uses a discriminated union on `toolOutput.type`:
 * - When `toolOutput.type === 'tool-result'`: `toolOutput.output` contains the tool result.
 * - When `toolOutput.type === 'tool-error'`: `toolOutput.error` contains the error.
 *
 * @param event - The event object containing tool call result information.
 */
type OnToolExecutionEndCallback<TOOLS extends ToolSet = ToolSet> = Callback<ToolExecutionEndEvent<TOOLS>>;
/** @deprecated Use `ToolExecutionStartEvent` instead. */
type OnToolCallStartEvent<TOOLS extends ToolSet = ToolSet> = ToolExecutionStartEvent<TOOLS>;
/** @deprecated Use `ToolExecutionEndEvent` instead. */
type OnToolCallFinishEvent<TOOLS extends ToolSet = ToolSet> = ToolExecutionEndEvent<TOOLS>;
/**
 * Mapping of tool names to functions that refine parsed tool inputs.
 *
 * Each refinement function receives the typed input for its tool and must return
 * an input with the same type shape. Refined inputs are used for tool execution,
 * output parts, lifecycle callbacks, and telemetry.
 */
type ToolInputRefinement<TOOLS extends ToolSet> = { [NAME in keyof TOOLS]?: (input: InferToolInput<TOOLS[NAME]>) => MaybePromiseLike<InferToolInput<TOOLS[NAME]>>; };
/**
 * Checks whether a tool context map contains any contextual tool entries.
 */
type IsEmptyObject<OBJECT> = keyof OBJECT extends never ? true : false;
/**
 * Makes the toolsContext setting optional, required, or unavailable based on
 * the tool set.
 */
type ToolsContextSettings<TOOLS extends ToolSet> = IsEmptyObject<InferToolSetContext<TOOLS>> extends true ? {
  toolsContext?: never;
} : HasRequiredKey<InferToolSetContext<TOOLS>> extends true ? {
  toolsContext: InferToolSetContext<TOOLS>;
} : {
  toolsContext?: InferToolSetContext<TOOLS>;
};
/**
 * Helper type for request options that include both tools and their context.
 */
type ToolsContextParameter<TOOLS extends ToolSet> = {
  tools?: TOOLS;
} & ToolsContextSettings<TOOLS>;
/** Internal policy, fixed before the model request starts. */
type StreamTextRetention = {
  /** Keep a replay branch for independently consumed stream projections. */
  replay: boolean;
  /** Collect complete content for results, callbacks, or subsequent steps. */
  collectContent: boolean;
};
type StreamTextInclude = {
  /**
   * Whether to retain the request body in step results.
   * The request body can be large when sending images or files.
   *
   * @default false
   */
  requestBody?: boolean;
  /**
   * Whether to retain the request messages in step results.
   * The request messages can be large when sending images or files.
   *
   * @default false
   */
  requestMessages?: boolean;
  /**
   * Whether to include raw chunks from the provider in the stream.
   *
   * When enabled, you will receive raw chunks with type 'raw' that contain
   * the unprocessed data from the provider.
   *
   * This allows access to cutting-edge provider features not yet wrapped by
   * the AI SDK.
   *
   * @default false
   */
  rawChunks?: boolean;
};
/**
 * A transformation that is applied to the stream.
 *
 * @param stopStream - A function that stops the source stream.
 * @param tools - The tools that are accessible to and can be called by the model. The model needs to support calling tools.
 */
type StreamTextTransform<TOOLS extends ToolSet> = (options: {
  tools: TOOLS;
  stopStream: () => void;
}) => TransformStream<TextStreamPart<TOOLS>, TextStreamPart<TOOLS>>;
/** A result that requests recovery from a streamed provider error. */
type StreamTextOnErrorResult = {
  retry: true;
};
/**
 * Existing observer callback that is set using the `onError` option.
 *
 * @param event - The event that is passed to the callback.
 */
type StreamTextOnErrorCallback = Callback<{
  error: unknown;
}>;
/**
 * Retry-capable callback that is set using the `onError` option.
 *
 * @param event - The event that is passed to the callback.
 */
type StreamTextOnErrorRetryCallback = (event: {
  error: unknown;
}) => PromiseLike<void | StreamTextOnErrorResult> | void | StreamTextOnErrorResult;
type StreamTextOnErrorHandler = (event: {
  error: unknown;
}) => void;
/**
 * Callback that is set using the `onChunk` option.
 *
 * @param event - The event that is passed to the callback.
 */
type StreamTextOnChunkCallback<TOOLS extends ToolSet> = (event: {
  chunk: TextStreamPart<TOOLS>;
}) => PromiseLike<void> | void;
type StreamTextEndEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = GenerateTextEndEvent<TOOLS, RUNTIME_CONTEXT> & {
  /**
   * The parsed output when an output setting was provided and parsing
   * succeeded.
   */
  readonly output?: InferCompleteOutput<OUTPUT>;
};
type StreamTextOnEndCallback<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = Callback<StreamTextEndEvent<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
/**
 * Callback that is set using the `onAbort` option.
 *
 * @param event - The event that is passed to the callback.
 */
type StreamTextOnAbortCallback<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context> = Callback<GenerateTextAbortEvent<TOOLS, RUNTIME_CONTEXT>>;
type StreamTextOptions<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context, OUTPUT extends Output, MODEL extends LanguageModel = LanguageModel, OPTIONS = ProviderOptions> = Parameters<typeof streamTextInternal<TOOLS, RUNTIME_CONTEXT, OUTPUT, MODEL, OPTIONS>>[0];
/**
 * Generate a text and call tools for a given prompt using a language model.
 *
 * This function streams the output. If you do not want to stream the output, use `generateText` instead.
 *
 * @param model - The language model to use.
 * @param tools - Tools that are accessible to and can be called by the model. The model needs to support calling tools.
 * @param toolOrder - Controls the order in which tools are sent to the provider. Tools not listed are appended alphabetically.
 * @param toolCallConcurrency - Maximum number of tool calls that may execute concurrently within a step. Set to 1 for sequential execution. Default: unlimited.
 *
 * @param system - A system message that will be part of the prompt.
 * @param prompt - A simple text prompt. You can either use `prompt` or `messages` but not both.
 * @param messages - A list of messages. You can either use `prompt` or `messages` but not both.
 * @param allowSystemInMessages - Whether system messages are allowed in the `prompt` or `messages` fields. Default: false.
 *
 * @param maxOutputTokens - Maximum number of tokens to generate.
 * @param temperature - Temperature setting.
 * The value is passed through to the provider. The range depends on the provider and model.
 * It is recommended to set either `temperature` or `topP`, but not both.
 * @param topP - Nucleus sampling.
 * The value is passed through to the provider. The range depends on the provider and model.
 * It is recommended to set either `temperature` or `topP`, but not both.
 * @param topK - Only sample from the top K options for each subsequent token.
 * Used to remove "long tail" low probability responses.
 * Recommended for advanced use cases only. You usually only need to use temperature.
 * @param presencePenalty - Presence penalty setting.
 * It affects the likelihood of the model to repeat information that is already in the prompt.
 * The value is passed through to the provider. The range depends on the provider and model.
 * @param frequencyPenalty - Frequency penalty setting.
 * It affects the likelihood of the model to repeatedly use the same words or phrases.
 * The value is passed through to the provider. The range depends on the provider and model.
 * @param stopSequences - Stop sequences.
 * If set, the model will stop generating text when one of the stop sequences is generated.
 * @param seed - The seed (integer) to use for random sampling.
 * If set and supported by the model, calls will generate deterministic results.
 *
 * @param maxRetries - Maximum number of retries. Set to 0 to disable retries. It also retries a retryable provider error that the response stream reports before the attempt produced any output. Default: 2.
 * @param streamRetries - Maximum number of retries for provider errors received after streaming starts and the attempt produced output. Errors before any output are retried through `maxRetries` instead. Set to 0 to disable automatic stream retries while allowing `onError` to request retries. Omit to disable explicit stream retry behavior. Default: 0.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param timeout - An optional timeout in milliseconds. The call will be aborted if it takes longer than the specified timeout.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 *
 * @param experimental_sandbox - The sandbox environment that is passed through to tool execution.
 * @param experimental_steering - A steering object that adds user messages to the generation at the next step boundary.
 * @param runtimeContext - User-defined runtime context that flows through the entire generation lifecycle.
 * @param experimental_refineToolInput - Optional mapping of tool names to functions that refine parsed tool inputs before tools are executed and before outputs, callbacks, and telemetry are recorded.
 *
 * @param onChunk - Callback that is called for each chunk of the stream. The stream processing will pause until the callback promise is resolved.
 * @param onError - Callback that is called when an error occurs during streaming. You can use it to log errors.
 * @param onStart - Callback invoked when generation begins, before any LLM calls.
 * @param experimental_onStart - Deprecated alias for `onStart`.
 * @param onStepStart - Callback invoked when each step begins, before the provider is called.
 * @param experimental_onStepStart - Deprecated alias for `onStepStart`.
 * @param onLanguageModelCallStart - Callback invoked immediately before each provider model call begins.
 * @param experimental_onLanguageModelCallStart - Deprecated alias for `onLanguageModelCallStart`.
 * @param onLanguageModelCallEnd - Callback invoked after each provider model call response is normalized and parsed.
 * @param experimental_onLanguageModelCallEnd - Deprecated alias for `onLanguageModelCallEnd`.
 * @param onToolExecutionStart - Callback invoked before each tool execution begins.
 * @param experimental_onToolCallStart - Deprecated alias for `onToolExecutionStart`.
 * @param onToolExecutionEnd - Callback invoked after each tool execution completes.
 * @param experimental_onToolCallFinish - Deprecated alias for `onToolExecutionEnd`.
 * @param onStepEnd - Callback that is called when each step (LLM call) ends, including intermediate steps.
 * @param onStepError - Callback that is called when a step that started fails before it produces a step result, i.e. when the provider call throws or rejects, or when the model stream ends without output. A provider `error` chunk still ends the step with `onStepEnd`, and an abort or timeout ends it with `onAbort`.
 * @param onStepFinish - Deprecated alias for `onStepEnd`.
 * @param onWarning - Callback that receives the warnings of the call instead of the global warning logger.
 * @param onEnd - Callback that is called when all steps are finished and the response is complete.
 * @param onFinish - Deprecated alias for `onEnd`.
 *
 * @returns
 * A result object for accessing different stream types and additional information.
 */
declare function streamText<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output<string, string, never>, MODEL extends LanguageModel = LanguageModel, const OPTIONS extends LanguageModelProviderOptionsInput<MODEL, OPTIONS> = LanguageModelProviderOptionsInput<MODEL, never>>(options: StreamTextOptions<TOOLS, RUNTIME_CONTEXT, OUTPUT, MODEL, OPTIONS>): StreamTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>;
/**
 * Stream text with a single consumer, without replay or final-content getters.
 * Accepts the same options as streamText and uses the same execution engine.
 */
declare function streamTextLowMemory<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output<string, string, never>, MODEL extends LanguageModel = LanguageModel, const OPTIONS extends LanguageModelProviderOptionsInput<MODEL, OPTIONS> = LanguageModelProviderOptionsInput<MODEL, never>>(options: StreamTextOptions<TOOLS, RUNTIME_CONTEXT, OUTPUT, MODEL, OPTIONS>): StreamTextSingleConsumerResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>;
declare function streamTextInternal<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output<string, string, never>, MODEL extends LanguageModel = LanguageModel, OPTIONS = unknown>({ model, tools, toolChoice, instructions, system, prompt, messages, allowSystemInMessages, maxRetries, streamRetries, abortSignal, timeout, headers, stopWhen, experimental_sandbox: sandbox, output, toolApproval, experimental_toolCallers, experimental_toolApprovalSecret, experimental_telemetry, telemetry, prepareStep, providerOptions: providerOptionsInput, activeTools, toolOrder, toolCallConcurrency, experimental_repairToolCall, repairToolCall, experimental_refineToolInput: refineToolInput, experimental_transform: transform, experimental_download: download, includeRawChunks, onChunk, onError: onErrorArg, onFinish, onEnd, onAbort, onStepEnd, onStepError, onStepFinish, onWarning, onStart, experimental_onStart, onStepStart, experimental_onStepStart, onLanguageModelCallStart, experimental_onLanguageModelCallStart, onLanguageModelCallEnd, experimental_onLanguageModelCallEnd, onToolExecutionStart, onToolExecutionEnd, experimental_onToolCallStart, experimental_onToolCallFinish, runtimeContext, toolsContext, experimental_include, include, _internal: { now, generateId, generateCallId, retention }, ...settings }: LanguageModelCallOptions & RequestOptions<TOOLS> & Prompt & ToolsContextParameter<TOOLS> & {
  /**
   * The language model to use.
   */
  model: MODEL;
  /**
   * The tool choice strategy. Default: 'auto'.
   */
  toolChoice?: ToolChoice<TOOLS>;
  /**
   * Condition for stopping the generation when there are tool results in the last step.
   * When the condition is an array, any of the conditions can be met to stop the generation.
   *
   * @default isStepCount(1)
   */
  stopWhen?: Arrayable<StopCondition<NoInfer<TOOLS>, RUNTIME_CONTEXT>>;
  /**
   * Optional telemetry configuration.
   */
  telemetry?: TelemetryOptions<RUNTIME_CONTEXT, NoInfer<TOOLS>>;
  /**
   * Optional telemetry configuration.
   *
   * @deprecated Use `telemetry` instead. This alias will be removed in a future major release.
   */
  experimental_telemetry?: TelemetryOptions<RUNTIME_CONTEXT, NoInfer<TOOLS>>;
  /**
   * Additional provider-specific options. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerOptions?: OPTIONS;
  /**
   * The sandbox environment that is passed through to tool execution.
   */
  experimental_sandbox?: Experimental_SandboxSession;
  /**
   * A steering object created with `experimental_createSteering()`.
   * Messages sent with it are added to the generation at the next step
   * boundary.
   */
  experimental_steering?: Steering;
  /**
   * Runtime context. Treat runtime context as immutable.
   * If you need to mutate runtime context, update it in `prepareStep`.
   */
  runtimeContext?: RUNTIME_CONTEXT;
  /**
   * Limits the tools that are available for the model to call without
   * changing the tool call and result types in the result.
   */
  activeTools?: ActiveTools<NoInfer<TOOLS>>;
  /**
   * Controls the order in which tools are sent to the provider.
   *
   * The list can be partial. Tools not listed in `toolOrder` are sent after
   * the listed tools, sorted alphabetically. This can improve provider-side
   * caching by keeping tool definitions in a stable order.
   */
  toolOrder?: ToolOrder<NoInfer<TOOLS>>;
  /**
   * Maximum number of tool calls that may execute concurrently within a step.
   *
   * Set to `1` to execute tool calls sequentially in the order they were
   * generated. By default, all tool calls execute concurrently.
   */
  toolCallConcurrency?: number;
  /**
   * Optional specification for parsing structured outputs from the LLM response.
   */
  output?: OUTPUT;
  /**
   * Optional tool approval configuration.
   *
   * This configuration takes precedence over tool-defined approval settings.
   */
  toolApproval?: ToolApprovalConfiguration<TOOLS, RUNTIME_CONTEXT>;
  /**
   * Configures which caller tools may invoke each tool.
   */
  experimental_toolCallers?: Experimental_ToolCallers<NoInfer<TOOLS>>;
  /**
   * Secret for HMAC-signing tool approval requests. When set, the server
   * signs approval requests at issuance and verifies the signature when
   * the approval is replayed, preventing client-forged approvals.
   * Approval requests for automatically denied tool calls are not signed.
   */
  experimental_toolApprovalSecret?: string | Uint8Array;
  /**
   * Optional function that you can use to provide different settings for a step.
   *
   * @param options - The options for the step.
   * @param options.steps - The steps that have been executed so far.
   * @param options.stepNumber - The number of the step that is being executed.
   * @param options.model - The model that is being used.
   *
   * @returns An object that contains the settings for the step.
   * If you return undefined (or for undefined settings), the settings from the outer level will be used.
   */
  prepareStep?: PrepareStepFunction<NoInfer<TOOLS>, RUNTIME_CONTEXT>;
  /**
   * A function that attempts to repair a tool call that failed to parse.
   */
  repairToolCall?: ToolCallRepairFunction<TOOLS>;
  /**
   * A function that attempts to repair a tool call that failed to parse.
   *
   * @deprecated Use `repairToolCall` instead.
   */
  experimental_repairToolCall?: ToolCallRepairFunction<TOOLS>;
  /**
   * Optional mapping of tool names to functions that refine parsed tool inputs.
   *
   * The refined input must have the same type shape as the tool input. Refined
   * inputs are used for tool execution, stream parts, callbacks, and telemetry.
   */
  experimental_refineToolInput?: ToolInputRefinement<NoInfer<TOOLS>>;
  /**
   * Optional stream transformations.
   * They are applied in the order they are provided.
   * The stream transformations must maintain the stream structure for streamText to work correctly.
   */
  experimental_transform?: Arrayable<StreamTextTransform<TOOLS>>;
  /**
   * Custom download function to use for URLs in the prompt and for
   * generated file URLs returned by the model.
   *
   * By default, prompt files are downloaded if the model does not support
   * the URL for the given media type. Generated file URLs are always
   * downloaded; returning `null` for them is an error.
   */
  experimental_download?: DownloadFunction | undefined;
  /**
   * Whether to include raw chunks from the provider in the stream.
   * When enabled, you will receive raw chunks with type 'raw' that contain the unprocessed data from the provider.
   * This allows access to cutting-edge provider features not yet wrapped by the AI SDK.
   * Defaults to false.
   *
   * @deprecated Use `include.rawChunks` instead.
   */
  includeRawChunks?: boolean;
  /**
   * Callback that is called for each chunk of the stream.
   * The stream processing will pause until the callback promise is resolved.
   */
  onChunk?: StreamTextOnChunkCallback<TOOLS>;
  /**
   * Callback that is invoked when an error occurs during streaming.
   * You can use it to log errors.
   * Return `{ retry: true }` to retry the current model step after a provider
   * error is received from the response stream when `streamRetries` is
   * explicitly configured.
   * The stream processing will pause until the callback promise is resolved.
   */
  onError?: StreamTextOnErrorCallback | StreamTextOnErrorRetryCallback | StreamTextOnErrorHandler;
  /**
   * Maximum number of automatic retries for provider errors received after
   * response streaming has started. Each retry reruns only the current model
   * step. Completed earlier steps and their tool results are preserved.
   *
   * Partial output from a failed attempt that was already emitted cannot be
   * retracted and remains in consumer-facing streams. It is excluded from
   * the recovered step result, structured output parsing, response messages,
   * and subsequent model steps.
   *
   * Set to `0` to disable automatic retries while allowing `onError` to
   * request one retry. When automatic retries are configured, `onError` can
   * request at most one additional retry after they are exhausted. Omit this
   * option to disable all stream retry behavior and preserve incremental tool
   * streaming for existing `onError` observers.
   *
   * @default 0 (stream retry behavior disabled when omitted)
   */
  streamRetries?: number;
  /**
   * Callback that is called when the LLM response and all request tool executions
   * (for tools that have an `execute` function) are finished.
   *
   * The usage is the combined usage of all steps.
   */
  onEnd?: StreamTextOnEndCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that is called when the LLM response and all request tool executions
   * (for tools that have an `execute` function) are finished.
   *
   * The usage is the combined usage of all steps.
   *
   * @deprecated Use `onEnd` instead.
   */
  onFinish?: StreamTextOnEndCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  onAbort?: StreamTextOnAbortCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when each step (LLM call) ends, including intermediate steps.
   */
  onStepEnd?: GenerateTextOnStepEndCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when a step that started fails before it
   * produces a step result. `onStepEnd` is not called for such a step.
   */
  onStepError?: GenerateTextOnStepErrorCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that receives the warnings of the call, e.g. unsupported
   * settings or deprecated prompt parts. When it is set, the warnings are
   * not sent to the global warning logger (`AI_SDK_LOG_WARNINGS`).
   */
  onWarning?: LogWarningsFunction;
  /**
   * Callback that is called when each step (LLM call) ends, including intermediate steps.
   *
   * @deprecated Use `onStepEnd` instead.
   */
  onStepFinish?: GenerateTextOnStepFinishCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the streamText operation begins,
   * before any LLM calls are made.
   */
  onStart?: GenerateTextOnStartCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that is called when the streamText operation begins,
   * before any LLM calls are made.
   *
   * @deprecated Use `onStart` instead.
   */
  experimental_onStart?: GenerateTextOnStartCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that is called when a step (LLM call) begins,
   * before the provider is called.
   */
  onStepStart?: GenerateTextOnStepStartCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that is called when a step (LLM call) begins,
   * before the provider is called.
   *
   * @deprecated Use `onStepStart` instead.
   */
  experimental_onStepStart?: GenerateTextOnStepStartCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that is called immediately before the provider model call begins.
   */
  onLanguageModelCallStart?: OnLanguageModelCallStartCallback;
  /**
   * Callback that is called immediately before the provider model call begins.
   *
   * @deprecated Use `onLanguageModelCallStart` instead.
   */
  experimental_onLanguageModelCallStart?: OnLanguageModelCallStartCallback;
  /**
   * Callback that is called after the model response has been normalized and parsed,
   * but before any client-side tool execution begins.
   */
  onLanguageModelCallEnd?: OnLanguageModelCallEndCallback<NoInfer<TOOLS>>;
  /**
   * Callback that is called after the model response has been normalized and parsed,
   * but before any client-side tool execution begins.
   *
   * @deprecated Use `onLanguageModelCallEnd` instead.
   */
  experimental_onLanguageModelCallEnd?: OnLanguageModelCallEndCallback<NoInfer<TOOLS>>;
  /**
   * Callback that is called right before a tool's execute function runs.
   */
  onToolExecutionStart?: OnToolExecutionStartCallback<NoInfer<TOOLS>>;
  /**
   * Callback that is called right before a tool's execute function runs.
   *
   * @deprecated Use `onToolExecutionStart` instead.
   */
  experimental_onToolCallStart?: OnToolExecutionStartCallback<NoInfer<TOOLS>>;
  /**
   * Callback that is called right after a tool's execute function completes (or errors).
   */
  onToolExecutionEnd?: OnToolExecutionEndCallback<NoInfer<TOOLS>>;
  /**
   * Callback that is called right after a tool's execute function completes (or errors).
   *
   * @deprecated Use `onToolExecutionEnd` instead.
   */
  experimental_onToolCallFinish?: OnToolExecutionEndCallback<NoInfer<TOOLS>>;
  /**
   * Settings for controlling what data is included in step results.
   * Disabling inclusion can help reduce memory usage when processing
   * large payloads like images.
   *
   * By default, request bodies and request messages are excluded.
   */
  include?: StreamTextInclude;
  /**
   * Settings for controlling what data is included in step results.
   *
   * @deprecated Use `include` instead.
   */
  experimental_include?: StreamTextInclude;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    now?: () => number;
    generateId?: IdGenerator;
    generateCallId?: IdGenerator;
    /** Internal policy used by the streaming-only facade. */
    retention?: StreamTextRetention;
  };
}, steeringRun: SteeringRun | undefined): StreamTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>;
type EnrichedStreamPart<TOOLS extends ToolSet, PARTIAL_OUTPUT> = {
  part: TextStreamPart<TOOLS>;
  partialOutput: PARTIAL_OUTPUT | undefined;
};
declare namespace output_d_exports {
  export { Output, array, choice, json, object, text };
}
interface Output<OUTPUT = any, PARTIAL = any, ELEMENT = any> {
  /**
   * The name of the output mode.
   */
  name: string;
  /**
   * The response format to use for the model.
   */
  responseFormat: PromiseLike<LanguageModelV4CallOptions['responseFormat']>;
  /**
   * Parses the complete output of the model.
   */
  parseCompleteOutput(options: {
    text: string;
  }, context: {
    response: Omit<LanguageModelResponseMetadata, 'messages' | 'body'>;
    usage: LanguageModelUsage;
    finishReason: FinishReason;
  }): Promise<OUTPUT>;
  /**
   * Parses the partial output of the model.
   */
  parsePartialOutput(options: {
    text: string;
  }): Promise<{
    partial: PARTIAL;
  } | undefined>;
  /**
   * Creates a stream transform that emits individual elements as they complete.
   */
  createElementStreamTransform(): TransformStream<EnrichedStreamPart<any, PARTIAL>, ELEMENT> | undefined;
}
/**
 * Output specification for text generation.
 * This is the default output mode that generates plain text.
 *
 * @returns An output specification for generating text.
 */
declare const text: () => Output<string, string, never>;
type ValidatedSchema<SCHEMA> = 0 extends 1 & SCHEMA ? never : [SCHEMA] extends [FlexibleSchema] ? SCHEMA : never;
type ResolveOutput<OUTPUT, SCHEMA> = [OUTPUT] extends [never] ? InferSchema<SCHEMA> : OUTPUT;
type ObjectOptions<SCHEMA> = {
  /**
   * The schema of the object to generate.
   */
  schema: SCHEMA;
  /**
   * Optional name of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g. via tool or schema name.
   */
  name?: string;
  /**
   * Optional description of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g. via tool or schema description.
   */
  description?: string;
};
/**
 * Output specification for typed object generation using schemas.
 * When the model generates a text response, it will return an object that matches the schema.
 *
 * @param schema - The schema of the object to generate.
 * @param name - Optional name of the output that should be generated. Used by some providers for additional LLM guidance, e.g. via tool or schema name.
 * @param description - Optional description of the output that should be generated. Used by some providers for additional LLM guidance, e.g. via tool or schema description.
 *
 * @returns An output specification for generating objects with the specified schema.
 */
declare function object<OBJECT>(options: ObjectOptions<FlexibleSchema<OBJECT>>): Output<OBJECT, DeepPartial<OBJECT>, never>;
declare function object<OUTPUT = never, SCHEMA = FlexibleSchema<OUTPUT>>(options: ObjectOptions<ValidatedSchema<SCHEMA>>): Output<ResolveOutput<OUTPUT, SCHEMA>, DeepPartial<ResolveOutput<OUTPUT, SCHEMA>>, never>;
type ArrayOptions<SCHEMA> = {
  /**
   * The schema of the array elements to generate.
   */
  element: SCHEMA;
  /**
   * Optional minimum number of elements to generate.
   */
  minItems?: number;
  /**
   * Optional maximum number of elements to generate.
   */
  maxItems?: number;
  /**
   * Optional name of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g. via tool or schema name.
   */
  name?: string;
  /**
   * Optional description of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g. via tool or schema description.
   */
  description?: string;
};
/**
 * Output specification for array generation.
 * When the model generates a text response, it will return an array of elements.
 *
 * @param element - The schema of the array elements to generate.
 * @param minItems - Optional minimum number of elements to generate.
 * @param maxItems - Optional maximum number of elements to generate.
 * @param name - Optional name of the output that should be generated. Used by some providers for additional LLM guidance, e.g. via tool or schema name.
 * @param description - Optional description of the output that should be generated. Used by some providers for additional LLM guidance, e.g. via tool or schema description.
 *
 * @returns An output specification for generating an array of elements.
 */
declare function array<ELEMENT>(options: ArrayOptions<FlexibleSchema<ELEMENT>>): Output<Array<ELEMENT>, Array<ELEMENT>, ELEMENT>;
declare function array<OUTPUT = never, SCHEMA = FlexibleSchema<OUTPUT>>(options: ArrayOptions<ValidatedSchema<SCHEMA>>): Output<Array<ResolveOutput<OUTPUT, SCHEMA>>, Array<ResolveOutput<OUTPUT, SCHEMA>>, ResolveOutput<OUTPUT, SCHEMA>>;
/**
 * Output specification for choice generation.
 * When the model generates a text response, it will return one of the choice options.
 *
 * @param options - The available choices.
 * @param name - Optional name of the output that should be generated. Used by some providers for additional LLM guidance, e.g. via tool or schema name.
 * @param description - Optional description of the output that should be generated. Used by some providers for additional LLM guidance, e.g. via tool or schema description.
 *
 * @returns An output specification for generating a choice.
 */
declare const choice: <CHOICE extends string>({ options: choiceOptions, name, description }: {
  options: Array<CHOICE>;
  /**
   * Optional name of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g. via tool or schema name.
   */
  name?: string;
  /**
   * Optional description of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g. via tool or schema description.
   */
  description?: string;
}) => Output<CHOICE, CHOICE, never>;
/**
 * Output specification for unstructured JSON generation.
 * When the model generates a text response, it will return a JSON object.
 *
 * @param name - Optional name of the output that should be generated. Used by some providers for additional LLM guidance, e.g. via tool or schema name.
 * @param description - Optional description of the output that should be generated. Used by some providers for additional LLM guidance, e.g. via tool or schema description.
 *
 * @returns An output specification for generating JSON.
 */
declare const json: ({ name, description }?: {
  /**
   * Optional name of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g. via tool or schema name.
   */
  name?: string;
  /**
   * Optional description of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g. via tool or schema description.
   */
  description?: string;
}) => Output<JSONValue$1, JSONValue$1, never>;
/**
 * Event passed to the `onStart` callback.
 *
 * Called when the generation operation begins, before any LLM calls.
 */
type GenerateTextStartEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** Identifies the operation type (e.g. 'ai.generateText' or 'ai.streamText'). */
  readonly operationId: string;
  /** The provider identifier (e.g., 'openai', 'anthropic'). */
  readonly provider: string;
  /** The specific model identifier (e.g., 'gpt-4o'). */
  readonly modelId: string;
  /** The tools available for this generation. */
  readonly tools: TOOLS | undefined;
  /** The tool choice strategy for this generation. */
  readonly toolChoice: ToolChoice<NoInfer<TOOLS>> | undefined;
  /** Limits which tools are available for the model to call. */
  readonly activeTools: ActiveTools<TOOLS>;
  /** Controls the order in which tools are sent to the provider. */
  readonly toolOrder: ToolOrder<TOOLS>;
  /** Maximum number of retries for failed requests. */
  readonly maxRetries: number;
  /**
   * Timeout configuration for the generation.
   * Can be a number (milliseconds) or an object with totalMs, stepMs,
   * firstChunkMs (streaming only), chunkMs, toolMs, and per-tool overrides via tools.
   */
  readonly timeout: TimeoutConfiguration<TOOLS> | undefined;
  /** Additional HTTP headers sent with the request. */
  readonly headers: Record<string, string | undefined> | undefined;
  /** Additional provider-specific options. */
  readonly providerOptions: ProviderOptions | undefined;
  /** The output specification for structured outputs, if configured. */
  readonly output: OUTPUT | undefined;
  /**
   * Tool context.
   */
  readonly toolsContext: InferToolSetContext<TOOLS>;
  /**
   * User-defined runtime context.
   */
  readonly runtimeContext: RUNTIME_CONTEXT;
} & LanguageModelCallOptions & StandardizedPrompt;
/**
 * Event passed to the `onStepStart` callback.
 *
 * Called when a step (LLM call) begins, before the provider is called.
 * Each step represents a single LLM invocation.
 */
type GenerateTextStepStartEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** The provider identifier (e.g., 'openai', 'anthropic'). */
  readonly provider: string;
  /** The specific model identifier (e.g., 'gpt-4o'). */
  readonly modelId: string;
  /** Zero-based index of the current step. */
  readonly stepNumber: number;
  /** The tools available for this generation. */
  readonly tools: TOOLS | undefined;
  /** The tool choice configuration for this step. */
  readonly toolChoice: ToolChoice<NoInfer<TOOLS>> | undefined;
  /** Limits which tools are available for this step. */
  readonly activeTools: ActiveTools<TOOLS>;
  /** Controls the order in which tools are sent to the provider for this step. */
  readonly toolOrder: ToolOrder<TOOLS>;
  /** Array of results from previous steps (empty for first step). */
  readonly steps: ReadonlyArray<StepResult<TOOLS, RUNTIME_CONTEXT>>;
  /** Additional provider-specific options for this step. */
  readonly providerOptions: ProviderOptions | undefined;
  /** The output specification for structured outputs, if configured. */
  readonly output: OUTPUT | undefined;
  /**
   * Runtime context. May be updated from `prepareStep` between steps.
   */
  readonly runtimeContext: RUNTIME_CONTEXT;
  /**
   * Tool context. May be updated from `prepareStep` between steps.
   */
  readonly toolsContext: InferToolSetContext<TOOLS>;
} & StandardizedPrompt;
/**
 * Event passed to the `onStepEnd` callback.
 *
 * Called when a step (LLM call) completes.
 * Includes the StepResult for that step along with the call identifier.
 */
type GenerateTextStepEndEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = StepResult<TOOLS, RUNTIME_CONTEXT>;
/**
 * Event passed to the `onEnd` callback.
 *
 * Called when the entire generation completes (all steps finished).
 * Includes the final step's result along with aggregated data from all steps.
 */
type GenerateTextEndEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** Zero-based index of the final step. */
  readonly stepNumber: number;
  /** Information about the model that produced the final step. */
  readonly model: StepResult<TOOLS, RUNTIME_CONTEXT>['model'];
  /**
   * Tool context from the final step.
   *
   * @deprecated Use `finalStep.toolsContext` instead.
   */
  readonly toolsContext: InferToolSetContext<TOOLS>;
  /**
   * Runtime context from the final step.
   *
   * @deprecated Use `finalStep.runtimeContext` instead.
   */
  readonly runtimeContext: RUNTIME_CONTEXT;
  /** The content that was generated in all steps. */
  readonly content: StepResult<TOOLS, RUNTIME_CONTEXT>['content'];
  /** The text that was generated in the final step. */
  readonly text: StepResult<TOOLS, RUNTIME_CONTEXT>['text'];
  /**
   * The reasoning that was generated in the final step.
   *
   * @deprecated Use `finalStep.reasoning` instead.
   */
  readonly reasoning: StepResult<TOOLS, RUNTIME_CONTEXT>['reasoning'];
  /**
   * The reasoning text that was generated in the final step.
   *
   * @deprecated Use `finalStep.reasoningText` instead.
   */
  readonly reasoningText: StepResult<TOOLS, RUNTIME_CONTEXT>['reasoningText'];
  /** Files that were generated in all steps. */
  readonly files: StepResult<TOOLS, RUNTIME_CONTEXT>['files'];
  /** Sources that were used as references in all steps. */
  readonly sources: StepResult<TOOLS, RUNTIME_CONTEXT>['sources'];
  /** Tool calls that were made in all steps. */
  readonly toolCalls: StepResult<TOOLS, RUNTIME_CONTEXT>['toolCalls'];
  /** Static tool calls that were made in all steps. */
  readonly staticToolCalls: StepResult<TOOLS, RUNTIME_CONTEXT>['staticToolCalls'];
  /** Dynamic tool calls that were made in all steps. */
  readonly dynamicToolCalls: StepResult<TOOLS, RUNTIME_CONTEXT>['dynamicToolCalls'];
  /** Tool results that were generated in all steps. */
  readonly toolResults: StepResult<TOOLS, RUNTIME_CONTEXT>['toolResults'];
  /** Static tool results that were generated in all steps. */
  readonly staticToolResults: StepResult<TOOLS, RUNTIME_CONTEXT>['staticToolResults'];
  /** Dynamic tool results that were generated in all steps. */
  readonly dynamicToolResults: StepResult<TOOLS, RUNTIME_CONTEXT>['dynamicToolResults'];
  /** The unified reason why the generation finished. Taken from the final step. */
  readonly finishReason: StepResult<TOOLS, RUNTIME_CONTEXT>['finishReason'];
  /** The raw reason why the generation finished. Taken from the final step. */
  readonly rawFinishReason: StepResult<TOOLS, RUNTIME_CONTEXT>['rawFinishReason'];
  /**
   * Why the generation stopped its tool loop, e.g. because of a stop
   * condition. `generateText`, `streamText`, and `ToolLoopAgent` always set it.
   */
  readonly stoppedBy?: StoppedBy;
  /** Aggregated token usage across all steps. */
  readonly usage: LanguageModelUsage;
  /**
   * Aggregated token usage across all steps.
   *
   * @deprecated Use `usage` instead.
   */
  readonly totalUsage: LanguageModelUsage;
  /** Warnings from the model provider in all steps. */
  readonly warnings: StepResult<TOOLS, RUNTIME_CONTEXT>['warnings'];
  /**
   * Additional request information from the final step.
   *
   * @deprecated Use `finalStep.request` instead.
   */
  readonly request: StepResult<TOOLS, RUNTIME_CONTEXT>['request'];
  /**
   * Additional response information from the final step.
   *
   * @deprecated Use `finalStep.response` instead.
   */
  readonly response: StepResult<TOOLS, RUNTIME_CONTEXT>['response'];
  /**
   * Additional provider-specific metadata from the final step.
   *
   * @deprecated Use `finalStep.providerMetadata` instead.
   */
  readonly providerMetadata: StepResult<TOOLS, RUNTIME_CONTEXT>['providerMetadata'];
  /** The response messages that were generated during the call. */
  readonly responseMessages: ResponseMessage[];
  /** Array containing results from all steps in the generation. */
  readonly steps: StepResult<TOOLS, RUNTIME_CONTEXT>[];
  /** The final step. This is a shortcut for `steps.at(-1)`. */
  readonly finalStep: StepResult<TOOLS, RUNTIME_CONTEXT>;
};
/**
 * Event passed to an `onAbort` callback for text generation.
 *
 * Called when a streaming text generation operation is aborted before it
 * completes.
 */
type GenerateTextAbortEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = {
  /** Unique identifier for this generation call, used to correlate events. */
  readonly callId: string;
  /** Details for all previously finished steps. */
  readonly steps: StepResult<TOOLS, RUNTIME_CONTEXT>[];
  /** The abort reason from the AbortSignal, when one is available. */
  readonly reason?: unknown;
};
/** @deprecated Use `GenerateTextStartEvent` instead. */
type OnStartEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = GenerateTextStartEvent<TOOLS, RUNTIME_CONTEXT, OUTPUT>;
/** @deprecated Use `GenerateTextStepStartEvent` instead. */
type OnStepStartEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = GenerateTextStepStartEvent<TOOLS, RUNTIME_CONTEXT, OUTPUT>;
/** @deprecated Use `GenerateTextStepEndEvent` instead. */
type OnStepFinishEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = GenerateTextStepEndEvent<TOOLS, RUNTIME_CONTEXT>;
/** @deprecated Use `GenerateTextEndEvent` instead. */
type OnFinishEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = GenerateTextEndEvent<TOOLS, RUNTIME_CONTEXT>;
/**
 * Callback that is set using the `onStart` option.
 *
 * Called when the generateText operation begins, before any LLM calls.
 * Use this callback for logging, analytics, or initializing state at the
 * start of a generation.
 *
 * @param event - The event object containing generation configuration.
 */
type GenerateTextOnStartCallback<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = Callback<GenerateTextStartEvent<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
/**
 * Callback that is set using the `onStepStart` option.
 *
 * Called when a step (LLM call) begins, before the provider is called.
 * Each step represents a single LLM invocation. Multiple steps occur when
 * using tool calls (the model may be called multiple times in a loop).
 *
 * @param event - The event object containing step configuration.
 */
type GenerateTextOnStepStartCallback<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = Callback<GenerateTextStepStartEvent<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
/**
 * Callback that is set using the `onStepEnd` option.
 *
 * Called when a step (LLM call) completes. The event includes all step result
 * properties (text, tool calls, usage, etc.) along with additional metadata.
 *
 * @param stepResult - The result of the step.
 */
type GenerateTextOnStepEndCallback<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = Callback<GenerateTextStepEndEvent<TOOLS, RUNTIME_CONTEXT>>;
/**
 * Callback that is set using the `onStepFinish` option.
 *
 * @deprecated Use `GenerateTextOnStepEndCallback` instead.
 */
type GenerateTextOnStepFinishCallback<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = GenerateTextOnStepEndCallback<TOOLS, RUNTIME_CONTEXT>;
/**
 * Event passed to the `onStepError` callback.
 *
 * Contains the step start event of the step that failed before it produced
 * a step result, along with the error.
 */
type GenerateTextStepErrorEvent<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = GenerateTextStepStartEvent<TOOLS, RUNTIME_CONTEXT, OUTPUT> & {
  /** The error that ended the step. */
  readonly error: unknown;
};
/**
 * Callback that is set using the `onStepError` option.
 *
 * Called when a step that started fails before it produces a step result:
 * when the provider call throws or rejects, or when the model stream ends
 * without output. `onStepEnd` is not called for such a step. A provider
 * `error` chunk does not fail the step, it still ends with `onStepEnd` and
 * `finishReason: 'error'`.
 *
 * In `generateText`, an abort or timeout also ends the step here. The error
 * is the abort or timeout error, or a provider error that has it as its
 * `cause`. In `streamText`, an abort or timeout ends the step
 * with `onAbort` instead.
 *
 * @param event - The step that failed and the error.
 */
type GenerateTextOnStepErrorCallback<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output> = Callback<GenerateTextStepErrorEvent<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
/**
 * Callback that is set using the `onEnd` option.
 *
 * Called when the entire generation completes (all steps finished).
 * The event includes the final step's result properties along with
 * aggregated data from all steps.
 *
 * @param event - The final result along with aggregated step data.
 */
type GenerateTextOnEndCallback<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = Callback<GenerateTextEndEvent<TOOLS, RUNTIME_CONTEXT>>;
/**
 * Callback that is set using the telemetry `onAbort` option.
 *
 * Called when a streaming text generation operation is aborted before it
 * completes.
 *
 * @param event - The abort event, including finished steps and abort reason.
 */
type GenerateTextOnAbortCallback<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = Callback<GenerateTextAbortEvent<TOOLS, RUNTIME_CONTEXT>>;
/**
 * Callback that is set using the `onFinish` option.
 *
 * @deprecated Use `GenerateTextOnEndCallback` instead.
 */
type GenerateTextOnFinishCallback<TOOLS extends ToolSet = ToolSet, RUNTIME_CONTEXT extends Context = Context> = GenerateTextOnEndCallback<TOOLS, RUNTIME_CONTEXT>;
/**
 * Event passed to the `onStart` callback for rerank operations.
 *
 * Called when the operation begins, before the reranking model is called.
 */
type RerankStartEvent<RUNTIME_CONTEXT extends Context = Context> = {
  /** User-defined runtime context. */
  readonly runtimeContext: RUNTIME_CONTEXT;
  /** Unique identifier for this rerank call, used to correlate events. */
  readonly callId: string;
  /** Identifies the operation type ('ai.rerank'). */
  readonly operationId: string;
  readonly provider: string;
  /** The specific model identifier (e.g., 'gpt-4o'). */
  readonly modelId: string;
  /** The documents being reranked. */
  readonly documents: Array<JSONObject | string>;
  /** The query to rerank the documents against. */
  readonly query: string;
  /** Number of top documents to return. */
  readonly topN: number | undefined;
  /** Maximum number of retries for failed requests. */
  readonly maxRetries: number;
  /** Additional HTTP headers sent with the request. */
  readonly headers: Record<string, string | undefined> | undefined;
  /** Additional provider-specific options. */
  readonly providerOptions: ProviderOptions | undefined;
};
/**
 * Event passed to the `onEnd` callback for rerank operations.
 *
 * Called when the operation completes, after the reranking model returns.
 */
type RerankEndEvent<RUNTIME_CONTEXT extends Context = Context> = {
  /** User-defined runtime context. */
  readonly runtimeContext: RUNTIME_CONTEXT;
  /** Unique identifier for this rerank call, used to correlate events. */
  readonly callId: string;
  /** Identifies the operation type ('ai.rerank'). */
  readonly operationId: string;
  readonly provider: string;
  /** The specific model identifier (e.g., 'gpt-4o'). */
  readonly modelId: string;
  /** The documents that were reranked. */
  readonly documents: Array<JSONObject | string>;
  /** The query that documents were reranked against. */
  readonly query: string;
  /** The reranked results sorted by relevance score in descending order. */
  readonly ranking: Array<{
    originalIndex: number;
    score: number;
    document: JSONObject | string;
  }>;
  /** Warnings from the reranking model. */
  readonly warnings: Array<Warning>;
  /** Optional provider-specific metadata. */
  readonly providerMetadata: ProviderMetadata | undefined;
  /** Response data including headers and body. */
  readonly response: {
    id?: string;
    timestamp: Date;
    modelId: string;
    headers?: Record<string, string>;
    body?: unknown;
  };
};
/**
 * Event fired when an individual reranking model call (inner doRerank) begins.
 */
type RerankingModelCallStartEvent = {
  /** Unique identifier for this rerank call, used to correlate events. */
  readonly callId: string;
  /** Identifies the inner operation ('ai.rerank.doRerank'). */
  readonly operationId: string;
  /** The provider identifier. */
  readonly provider: string;
  /** The specific model identifier. */
  readonly modelId: string;
  /** The documents being reranked. */
  readonly documents: Array<JSONObject | string>;
  /** The type of documents ('text' or 'object'). */
  readonly documentsType: string;
  /** The query to rerank against. */
  readonly query: string;
  /** Number of top documents to return. */
  readonly topN: number | undefined;
};
/**
 * Event fired when an individual reranking model call (doRerank) completes.
 *
 * Contains the ranking results from the model response.
 */
type RerankingModelCallEndEvent = {
  /** Unique identifier for this rerank call, used to correlate events. */
  readonly callId: string;
  /** Identifies the inner operation ('ai.rerank.doRerank'). */
  readonly operationId: string;
  /** The provider identifier. */
  readonly provider: string;
  /** The specific model identifier. */
  readonly modelId: string;
  /** The type of documents ('text' or 'object'). */
  readonly documentsType: string;
  /** The ranking results from the model. */
  readonly ranking: Array<{
    index: number;
    relevanceScore: number;
  }>;
};
/**
 * Event passed to telemetry integrations when speech generation begins.
 */
type GenerateSpeechStartEvent = {
  /** Unique identifier for this speech generation call. */
  readonly callId: string;
  /** Identifies the operation type (`ai.generateSpeech`). */
  readonly operationId: 'ai.generateSpeech';
  /** The provider identifier. */
  readonly provider: string;
  /** The specific model identifier. */
  readonly modelId: string;
  /** The text to convert to speech. */
  readonly text: string;
  /** The requested voice. */
  readonly voice: string | undefined;
  /** The requested output format. */
  readonly outputFormat: string | undefined;
  /** Additional speech instructions. */
  readonly instructions: string | undefined;
  /** The requested speech speed. */
  readonly speed: number | undefined;
  /** The requested language. */
  readonly language: string | undefined;
  /** Maximum number of retries for failed requests. */
  readonly maxRetries: number;
  /** Additional HTTP headers sent with the request. */
  readonly headers: Record<string, string> | undefined;
  /** Additional provider-specific options. */
  readonly providerOptions: ProviderOptions;
};
/**
 * Event passed to telemetry integrations when speech generation completes.
 *
 * Raw audio is intentionally not included. Integrations receive only its size,
 * media type, and format.
 */
type GenerateSpeechEndEvent = {
  /** Unique identifier for this speech generation call. */
  readonly callId: string;
  /** Identifies the operation type (`ai.generateSpeech`). */
  readonly operationId: 'ai.generateSpeech';
  /** The provider identifier. */
  readonly provider: string;
  /** The specific model identifier. */
  readonly modelId: string;
  /** The text that was converted to speech. */
  readonly text: string;
  /** Metadata about the generated audio. */
  readonly audio: {
    readonly byteLength: number;
    readonly mediaType: string;
    readonly format: string;
  };
  /** Usage reported by the provider, when available. */
  readonly usage: JSONObject | undefined;
  /** Warnings from the speech model. */
  readonly warnings: Array<Warning>;
  /** Optional provider-specific metadata. */
  readonly providerMetadata: ProviderMetadata | undefined;
  /** Response metadata from the provider. */
  readonly response: SpeechModelResponseMetadata;
};
/**
 * Event passed to telemetry integrations when transcription begins.
 */
type TranscriptionStartEventFor<OPERATION_ID extends string> = {
  /** Unique identifier for this transcription call. */
  readonly callId: string;
  /** Identifies the operation type (`ai.transcribe` or `ai.streamTranscribe`). */
  readonly operationId: OPERATION_ID;
  /** The provider identifier. */
  readonly provider: string;
  /** The specific model identifier. */
  readonly modelId: string;
  /**
   * Metadata about the input audio. Native URL transcription does not inspect
   * the audio, so its byte length and media type are unknown. Streaming byte
   * length is reported on the end event after consuming the stream.
   */
  readonly audio: {
    readonly byteLength: number | undefined;
    /**
     * The media type, when it is known before input preparation completes.
     * URL downloads and invalid inline inputs can begin without this metadata.
     */
    readonly mediaType: string | undefined;
  };
  /** The raw input format for streaming transcription. */
  readonly inputAudioFormat: SharedV4AudioFormat | undefined;
  /** Maximum number of retries for non-streaming transcription. */
  readonly maxRetries: number | undefined;
  /** Additional HTTP or WebSocket headers sent with the request. */
  readonly headers: Record<string, string> | undefined;
  /** Additional provider-specific options. */
  readonly providerOptions: ProviderOptions;
};
type TranscriptionStartEvent = TranscriptionStartEventFor<'ai.transcribe'> & {
  /** Requested shared timing granularities, when specified. */
  readonly timestampGranularities?: Array<TranscriptionModelV4TimestampGranularity>;
};
type StreamTranscriptionStartEvent = TranscriptionStartEventFor<'ai.streamTranscribe'>;
/**
 * Event passed to telemetry integrations when transcription completes.
 *
 * Raw audio is intentionally not included.
 */
type TranscriptionEndEventFor<OPERATION_ID extends string> = {
  /** Unique identifier for this transcription call. */
  readonly callId: string;
  /** Identifies the operation type (`ai.transcribe` or `ai.streamTranscribe`). */
  readonly operationId: OPERATION_ID;
  /** The provider identifier. */
  readonly provider: string;
  /** The specific model identifier. */
  readonly modelId: string;
  /** Metadata about the input audio. */
  readonly audio: {
    readonly byteLength: OPERATION_ID extends 'ai.transcribe' ? number | undefined : number;
    readonly mediaType: OPERATION_ID extends 'ai.transcribe' ? string | undefined : string;
  };
  /** The complete transcript. */
  readonly text: string;
  /** Transcript segments with timing information, retaining provider behavior. */
  readonly segments: Array<{
    readonly text: string;
    readonly startSecond: number;
    readonly endSecond: number;
  }>;
  /** The detected language. */
  readonly language: string | undefined;
  /** The duration of the input audio, when available. */
  readonly durationInSeconds: number | undefined;
  /** Usage reported by the provider, when available. */
  readonly usage: JSONObject | undefined;
  /** Warnings from the transcription model. */
  readonly warnings: Array<Warning>;
  /** Optional provider-specific metadata. */
  readonly providerMetadata: ProviderMetadata | undefined;
  /** Response metadata from the provider. */
  readonly response: TranscriptionModelResponseMetadata;
};
type TranscriptionEndEvent = TranscriptionEndEventFor<'ai.transcribe'> & {
  /** Word timings returned by the provider, whether requested or returned by default. */
  readonly words?: Array<{
    readonly text: string;
    readonly startSecond: number;
    readonly endSecond: number;
  }>;
};
type StreamTranscriptionEndEvent = TranscriptionEndEventFor<'ai.streamTranscribe'>;
declare const AI_SDK_TELEMETRY_TRACING_CHANNEL = "ai:telemetry";
type TelemetryTracingEventType = 'generateText' | 'streamText' | 'step' | 'languageModelCall' | 'executeTool' | 'embed' | 'embedMany' | 'rerank' | 'generateSpeech' | 'transcribe' | 'streamTranscribe' | 'experimental_decide' | 'experimental_extract';
type TelemetryTracingChannelMessage<EVENT = unknown> = {
  readonly type: TelemetryTracingEventType;
  readonly event: EVENT;
};
type TracingChannelContext = {
  run<T>(execute: () => T): T;
};
/** Serializable tracing identity shared by the processes of a durable run. */
type DurableTelemetryContext = {
  traceId: string;
  rootSpanId: string;
  /** The integration's root-span data, reused when the run is reported. */
  rootSpanName?: string;
  rootAttributes?: Record<string, string | number | boolean | Array<string | null | undefined> | Array<number | null | undefined> | Array<boolean | null | undefined> | undefined>;
  traceFlags: number;
  traceState?: string;
  samplingDecision: 0 | 1 | 2;
  parentSpanContext?: {
    traceId: string;
    spanId: string;
    traceFlags: number;
    traceState?: string;
  };
};
/** Identifies live model events and the run events reported after completion. */
type DurableTelemetryEventContext = {
  run: DurableTelemetryContext;
  stepNumber?: number;
  phase: 'live' | 'replay';
  /** Context has already been filtered before crossing the step boundary. */
  runtimeContext?: Record<string, unknown>;
  headers?: Record<string, string | undefined>;
};
type InferTelemetryEvent<EVENT> = EVENT & Omit<TelemetryOptions, 'integrations' | 'isEnabled' | 'includeRuntimeContext'> & {
  /**
   * The version of the `ai` package that emitted this event.
   * Absent in older releases.
   */
  readonly aiVersion?: string;
  /**
   * Time at which the event occurred, in milliseconds since the Unix epoch.
   *
   * Set when events are reported after they happened, for example when a
   * durable workflow reports a run that spanned several processes.
   * Integrations should use it instead of the current time when present.
   */
  readonly timestamp?: number;
  readonly durableContext?: DurableTelemetryEventContext;
};
type BivariantCallback<EVENT> = {
  bivarianceHack(event: EVENT): PromiseLike<void> | void;
}['bivarianceHack'];
type OperationStartEvent = GenerateTextStartEvent | GenerateObjectStartEvent | EmbedStartEvent | RerankStartEvent | GenerateSpeechStartEvent | TranscriptionStartEvent;
type OperationEndEvent = GenerateTextEndEvent | GenerateObjectEndEvent<unknown> | EmbedEndEvent | RerankEndEvent | GenerateSpeechEndEvent | TranscriptionEndEvent;
interface TelemetryDispatcher {
  /**
   * Runs awaited work inside a diagnostics-channel tracing span.
   */
  runInTracingChannelSpan?: <T>(options: {
    type: TelemetryTracingEventType;
    event: unknown;
    execute: () => PromiseLike<T>;
  }) => Promise<T>;
  /**
   * Opens a tracing span context whose completion is observed separately.
   * This is used by streamed operations that must preserve stream timing while
   * still creating child spans with the correct parent.
   */
  startTracingChannelContext?: (options: {
    type: TelemetryTracingEventType;
    event: unknown;
    completion: PromiseLike<unknown>;
  }) => TracingChannelContext | undefined;
  onStart?: Callback<OperationStartEvent>;
  onStepStart?: Callback<GenerateTextStepStartEvent>;
  onLanguageModelCallStart?: OnLanguageModelCallStartCallback;
  onLanguageModelCallEnd?: OnLanguageModelCallEndCallback;
  onToolExecutionStart?: Callback<ToolExecutionStartEvent>;
  onToolExecutionEnd?: Callback<ToolExecutionEndEvent>;
  onStepEnd?: Callback<GenerateTextStepEndEvent>;
  /** @deprecated Use `onStepEnd` instead. */
  onStepFinish?: Callback<GenerateTextStepEndEvent>;
  onStepError?: Callback<GenerateTextStepErrorEvent>;
  onObjectStepStart?: Callback<GenerateObjectStepStartEvent>;
  onObjectStepEnd?: Callback<GenerateObjectStepEndEvent>;
  onEmbedStart?: Callback<EmbeddingModelCallStartEvent>;
  onEmbedEnd?: Callback<EmbeddingModelCallEndEvent>;
  onRerankStart?: Callback<RerankingModelCallStartEvent>;
  onRerankEnd?: Callback<RerankingModelCallEndEvent>;
  experimental_onDecideStart?: Callback<DecideStartEvent>;
  experimental_onDecisionModelCallStart?: Callback<DecisionModelCallStartEvent>;
  experimental_onDecisionModelCallEnd?: Callback<DecisionModelCallEndEvent>;
  experimental_onDecideEnd?: Callback<DecideEndEvent>;
  experimental_onExtractStart?: Callback<ExtractStartEvent>;
  experimental_onExtractionModelCallStart?: Callback<ExtractionModelCallStartEvent>;
  experimental_onExtractionModelCallEnd?: Callback<ExtractionModelCallEndEvent>;
  experimental_onExtractEnd?: Callback<ExtractEndEvent>;
  experimental_onStreamTranscriptionStart?: Callback<StreamTranscriptionStartEvent>;
  experimental_onStreamTranscriptionEnd?: Callback<StreamTranscriptionEndEvent>;
  onEnd?: Callback<OperationEndEvent>;
  onAbort?: Callback<GenerateTextAbortEvent>;
  onError?: Callback<unknown>;
  executeLanguageModelCall?: Telemetry['executeLanguageModelCall'];
  executeTool?: Telemetry['executeTool'];
}
/**
 * Implement this interface to create custom telemetry integrations.
 * Methods can be sync or return a PromiseLike.
 */
interface Telemetry {
  /**
   * Capture a serializable tracing identity before a durable run's model calls.
   * Return undefined to preserve live per-model operations when the integration
   * cannot reconstruct a run span across processes. Integrations without this
   * hook receive the recorded lifecycle after completion.
   */
  experimental_durable?: {
    captureContext: (event: InferTelemetryEvent<GenerateTextStartEvent>) => DurableTelemetryContext | undefined | PromiseLike<DurableTelemetryContext | undefined>;
  };
  /**
   * Called when an operation begins. Fired for text generation
   * (generateText/streamText), object generation (generateObject/streamObject),
   * embedding (embed/embedMany), reranking, speech generation, and
   * non-streaming transcription operations.
   *
   * Use the `operationId` field to distinguish between operation types.
   */
  onStart?: BivariantCallback<InferTelemetryEvent<OperationStartEvent>>;
  /**
   * Called when an individual step (single LLM invocation) begins.
   * A generation may consist of multiple steps (e.g. when tool calls trigger
   * follow-up LLM calls). Use this to create per-step spans or record
   * step-level inputs.
   *
   * The event includes the step number, accumulated previous step results,
   * and the messages that will be sent to the model.
   */
  onStepStart?: Callback<InferTelemetryEvent<GenerateTextStepStartEvent>>;
  /**
   * Called immediately before the provider model call begins.
   * Unlike `onStepStart`, this callback is scoped to model work only and
   * excludes any later client-side tool execution.
   */
  onLanguageModelCallStart?: Callback<InferTelemetryEvent<LanguageModelCallStartEvent>>;
  /**
   * Called after the model response has been normalized and parsed, but before
   * any client-side tool execution begins.
   */
  onLanguageModelCallEnd?: Callback<InferTelemetryEvent<LanguageModelCallEndEvent>>;
  /**
   * Called when a tool execution begins, before the tool's `execute` function
   * is invoked. Use this to create tool-level spans or log tool invocations.
   */
  onToolExecutionStart?: Callback<InferTelemetryEvent<ToolExecutionStartEvent>>;
  /**
   * Called when a tool execution completes, either successfully or with an error.
   * The event uses a discriminated union on the `success` field — check
   * `event.success` to determine whether `output` or `error` is available.
   *
   * The event includes execution time (`toolExecutionMs`) for performance tracking.
   */
  onToolExecutionEnd?: Callback<InferTelemetryEvent<ToolExecutionEndEvent>>;
  /**
   * Called when an individual step (single LLM invocation) completes.
   * The event is a `StepResult` containing the model's response, tool calls
   * and results, usage statistics, finish reason, and optional request/response
   * bodies.
   */
  onStepEnd?: Callback<InferTelemetryEvent<GenerateTextStepEndEvent>>;
  /**
   * Called when an individual step (single LLM invocation) completes.
   *
   * @deprecated Use `onStepEnd` instead.
   */
  onStepFinish?: Callback<InferTelemetryEvent<GenerateTextStepEndEvent>>;
  /**
   * Called when a step that started fails before it produces a step result.
   * Use it to close step-level spans. The call then ends with `onError`.
   */
  onStepError?: Callback<InferTelemetryEvent<GenerateTextStepErrorEvent>>;
  /**
   * Called when an object generation step (single LLM invocation) begins.
   * For generateObject/streamObject there is always exactly one step.
   *
   * @deprecated
   */
  onObjectStepStart?: Callback<InferTelemetryEvent<GenerateObjectStepStartEvent>>;
  /**
   * Called when an object generation step (single LLM invocation) completes,
   * with the raw result before JSON parsing and schema validation.
   *
   * @deprecated
   */
  onObjectStepEnd?: Callback<InferTelemetryEvent<GenerateObjectStepEndEvent>>;
  /**
   * Called when an individual embedding model call (doEmbed) begins.
   * For `embed`, there is one call. For `embedMany`, there may be multiple
   * calls when values are chunked.
   */
  onEmbedStart?: Callback<InferTelemetryEvent<EmbeddingModelCallStartEvent>>;
  /**
   * Called when an individual embedding model call (doEmbed) completes.
   * Contains the embeddings, usage, and any warnings from the model response.
   */
  onEmbedEnd?: Callback<InferTelemetryEvent<EmbeddingModelCallEndEvent>>;
  /**
   * Called when an individual reranking model call (doRerank) begins.
   * There is one call per `rerank` invocation.
   */
  onRerankStart?: Callback<InferTelemetryEvent<RerankingModelCallStartEvent>>;
  /**
   * Called when an individual reranking model call (doRerank) completes.
   * Contains the ranking results from the model response.
   */
  onRerankEnd?: Callback<InferTelemetryEvent<RerankingModelCallEndEvent>>;
  /** @deprecated Use `experimental_onDecideStart` instead. */
  experimental_onEvaluateStart?: Callback<InferTelemetryEvent<DecideStartEvent>>;
  /** @deprecated Use `experimental_onDecisionModelCallStart` instead. */
  experimental_onEvaluationModelCallStart?: Callback<InferTelemetryEvent<DecisionModelCallStartEvent>>;
  /** @deprecated Use `experimental_onDecisionModelCallEnd` instead. */
  experimental_onEvaluationModelCallEnd?: Callback<InferTelemetryEvent<DecisionModelCallEndEvent>>;
  /** @deprecated Use `experimental_onDecideEnd` instead. */
  experimental_onEvaluateEnd?: Callback<InferTelemetryEvent<DecideEndEvent>>;
  /** Called when an experimental decision operation begins. */
  experimental_onDecideStart?: Callback<InferTelemetryEvent<DecideStartEvent>>;
  /**
   * Called immediately before an experimental decision model call begins.
   * The logical model call includes any provider retries.
   */
  experimental_onDecisionModelCallStart?: Callback<InferTelemetryEvent<DecisionModelCallStartEvent>>;
  /**
   * Called after an experimental decision model response has been validated.
   * The logical model call includes any provider retries.
   */
  experimental_onDecisionModelCallEnd?: Callback<InferTelemetryEvent<DecisionModelCallEndEvent>>;
  /** Called when an experimental decision operation completes. */
  experimental_onDecideEnd?: Callback<InferTelemetryEvent<DecideEndEvent>>;
  /** Called when an experimental extraction operation begins. */
  experimental_onExtractStart?: Callback<InferTelemetryEvent<ExtractStartEvent>>;
  /**
   * Called immediately before an experimental extraction model call begins.
   * The logical model call includes any provider retries.
   */
  experimental_onExtractionModelCallStart?: Callback<InferTelemetryEvent<ExtractionModelCallStartEvent>>;
  /**
   * Called after an experimental extraction model response has been validated.
   * The logical model call includes any provider retries.
   */
  experimental_onExtractionModelCallEnd?: Callback<InferTelemetryEvent<ExtractionModelCallEndEvent>>;
  /** Called when an experimental extraction operation completes. */
  experimental_onExtractEnd?: Callback<InferTelemetryEvent<ExtractEndEvent>>;
  /** Called when an experimental streaming transcription operation begins. */
  experimental_onStreamTranscriptionStart?: Callback<InferTelemetryEvent<StreamTranscriptionStartEvent>>;
  /** Called when an experimental streaming transcription operation completes. */
  experimental_onStreamTranscriptionEnd?: Callback<InferTelemetryEvent<StreamTranscriptionEndEvent>>;
  /**
   * Called when an operation completes. Fired for text generation
   * (generateText/streamText), object generation (generateObject/streamObject),
   * embedding (embed/embedMany), reranking, speech generation, and
   * non-streaming transcription operations.
   *
   * Use the event shape or `operationId` to distinguish between operation types.
   */
  onEnd?: BivariantCallback<InferTelemetryEvent<OperationEndEvent>>;
  /**
   * Called when a streaming text generation operation is aborted before it
   * completes.
   */
  onAbort?: Callback<InferTelemetryEvent<GenerateTextAbortEvent>>;
  /**
   * Called when an unrecoverable error occurs during the generation lifecycle.
   * The error value is untyped — it may be an `Error` instance, an `AISDKError`,
   * or any thrown value.
   *
   * Use this to record error details on telemetry spans and set error status.
   */
  onError?: Callback<unknown>;
  /**
   * Optionally runs the language model call in a telemetry-integration-specific context. This enables
   * auto-instrumented model provider requests to become children of the current
   * model-call span.
   *
   * The options carry the model-call start-event content as context (the event
   * fields are optional), alongside the always-present `callId` and the
   * `execute` function that performs the model call.
   */
  executeLanguageModelCall?: <T>(options: Partial<InferTelemetryEvent<LanguageModelCallStartEvent>> & {
    callId: string;
    execute: () => PromiseLike<T>;
  }) => PromiseLike<T>;
  /**
   * Optionally runs the tool execute function in a telemetry-integration-specific context. This enables
   * nested traces — e.g. when a tool's `execute` function calls `generateText`,
   * the inner call's spans become children of the tool span.
   *
   * The options carry the tool-execution start-event content as context (the
   * event fields are optional), alongside the always-present `callId`,
   * `toolCallId`, and the `execute` function to run.
   */
  executeTool?: <T>(options: Partial<InferTelemetryEvent<ToolExecutionStartEvent>> & {
    callId: string;
    toolCallId: string;
    execute: () => PromiseLike<T>;
  }) => PromiseLike<T>;
}
declare const getOriginalFetch: () => typeof fetch;
declare function callCompletionApi({ api, prompt, credentials, headers, body, streamProtocol, setCompletion, setLoading, setError, setAbortController, getAbortController, onFinish, onError, fetch }: {
  api: string;
  prompt: string;
  credentials: RequestCredentials | undefined;
  headers: HeadersInit | undefined;
  body: Record<string, any>;
  streamProtocol: 'data' | 'text' | undefined;
  setCompletion: (completion: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: Error | undefined) => void;
  setAbortController: (abortController: AbortController | null) => void;
  getAbortController?: () => AbortController | null | undefined;
  onFinish: ((prompt: string, completion: string) => void) | undefined;
  onError: ((error: Error) => void) | undefined;
  fetch: ReturnType<typeof getOriginalFetch> | undefined;
}): Promise<string | null | undefined>;
/**
 * Transport interface for handling chat message communication and streaming.
 *
 * The `ChatTransport` interface provides fine-grained control over how messages
 * are sent to API endpoints and how responses are processed. This enables
 * alternative communication protocols like WebSockets, custom authentication
 * patterns, or specialized backend integrations.
 *
 * @template UI_MESSAGE - The UI message type extending UIMessage
 */
interface ChatTransport<UI_MESSAGE extends UIMessage> {
  /**
   * Whether reconnecting returns the complete response from its beginning.
   * Complete replays must reset the streaming message state before processing
   * the first start chunk.
   */
  readonly resumeStreamIsReplay?: boolean;
  /**
   * Releases persistent resources owned by the transport.
   *
   * The caller that creates a transport owns its lifecycle and should call
   * this method when no consumers remain. `AbstractChat.dispose()` calls it
   * for directly managed chat instances.
   */
  close?: () => void;
  /**
   * Sends messages to the chat API endpoint and returns a streaming response.
   *
   * This method handles both new message submission and message regeneration.
   * It supports real-time streaming of responses through UIMessageChunk events.
   *
   * @param options - Configuration object containing:
   * @param options.trigger - The type of message submission:
   *   - `'submit-message'`: Submitting a new user message
   *   - `'regenerate-message'`: Regenerating an assistant response
   * @param options.chatId - Unique identifier for the chat session
   * @param options.messageId - ID of the message to regenerate (for regenerate-message trigger) or undefined for new messages
   * @param options.messages - Array of UI messages representing the conversation history
   * @param options.abortSignal - Signal to abort the request if needed
   * @param options.headers - Additional HTTP headers to include in the request
   * @param options.body - Additional JSON properties to include in the request body
   * @param options.metadata - Custom metadata to attach to the request
   *
   * @returns Promise resolving to a ReadableStream of UIMessageChunk objects.
   *   The stream emits various chunk types like:
   *   - `text-start`, `text-delta`, `text-end`: For streaming text content
   *   - `tool-input-start`, `tool-input-delta`, `tool-input-available`: For tool calls
   *   - `data-part-start`, `data-part-delta`, `data-part-available`: For data parts
   *   - `error`: For error handling
   *
   * @throws Error when the API request fails or response is invalid
   */
  sendMessages: (options: {
    /** The type of message submission - either new message or regeneration */
    trigger: 'submit-message' | 'regenerate-message';
    /** Unique identifier for the chat session */
    chatId: string;
    /** ID of the message to regenerate, or undefined for new messages */
    messageId: string | undefined;
    /** Array of UI messages representing the conversation history */
    messages: UI_MESSAGE[];
    /** Signal to abort the request if needed */
    abortSignal: AbortSignal | undefined;
  } & ChatRequestOptions) => Promise<ReadableStream<UIMessageChunk>>;
  /**
   * Reconnects to an existing streaming response for the specified chat session.
   *
   * This method is used to resume streaming when a connection is interrupted
   * or when resuming a chat session. It's particularly useful for maintaining
   * continuity in long-running conversations or recovering from network issues.
   *
   * @param options - Configuration object containing:
   * @param options.chatId - Unique identifier for the chat session to reconnect to
   * @param options.abortSignal - Signal to abort the reconnection request if needed
   * @param options.headers - Additional HTTP headers to include in the reconnection request
   * @param options.body - Additional JSON properties to include in the request body
   * @param options.metadata - Custom metadata to attach to the request
   *
   * @returns Promise resolving to:
   *   - `ReadableStream<UIMessageChunk>`: If an active stream is found and can be resumed
   *   - `null`: If no active stream exists for the specified chat session (e.g., response already completed)
   *
   * @throws Error when the reconnection request fails or response is invalid
   */
  reconnectToStream: (options: {
    /** Unique identifier for the chat session to reconnect to */
    chatId: string;
    /** Signal to abort the reconnection request if needed */
    abortSignal?: AbortSignal;
  } & ChatRequestOptions) => Promise<ReadableStream<UIMessageChunk> | null>;
}
type CreateUIMessage<UI_MESSAGE extends UIMessage> = Omit<UI_MESSAGE, 'id' | 'role'> & {
  id?: UI_MESSAGE['id'];
  role?: UI_MESSAGE['role'];
};
type UIDataPartSchemas = Record<string, FlexibleSchema>;
type UIDataTypesToSchemas<T extends UIDataTypes> = { [K in keyof T]: FlexibleSchema<T[K]>; };
type InferUIDataParts<T extends UIDataPartSchemas> = { [K in keyof T]: InferSchema<T[K]>; };
type ChatRequestOptions = {
  /**
   * Additional headers that should be to be passed to the API endpoint.
   */
  headers?: Record<string, string> | Headers;
  /**
   * Additional body JSON properties that should be sent to the API endpoint.
   */
  body?: object;
  metadata?: unknown;
};
/**
 * Function that can be called to add a tool approval response to the chat.
 */
type ChatAddToolApproveResponseFunction = ({ id, approved, reason, options }: {
  id: string;
  /**
   * Flag indicating whether the approval was granted or denied.
   */
  approved: boolean;
  /**
   * Optional reason for the approval or denial.
   */
  reason?: string;
  /**
   * Optional request options to be used if `sendAutomaticallyWhen` callback returns true.
   */
  options?: ChatRequestOptions;
}) => void | PromiseLike<void>;
/**
 * Function that can be called to add a tool output to the chat.
 */
type ChatAddToolOutputFunction<UI_MESSAGE extends UIMessage> = <TOOL extends keyof InferUIMessageTools<UI_MESSAGE>>({ state, tool, toolCallId, output, errorText, options }: {
  /**
   * Name of the tool that was called.
   */
  tool: TOOL;
  /**
   * Identifier of the tool call to add output for.
   */
  toolCallId: string;
  /**
   * Optional request options to be used if `sendAutomaticallyWhen` callback returns true.
   */
  options?: ChatRequestOptions;
} & ({
  state?: 'output-available';
  output: InferUIMessageTools<UI_MESSAGE>[TOOL]['output'];
  errorText?: never;
} | {
  state: 'output-error';
  output?: never;
  errorText: string;
})) => void | PromiseLike<void>;
type ChatStatus = 'submitted' | 'streaming' | 'ready' | 'error';
interface ChatState<UI_MESSAGE extends UIMessage> {
  status: ChatStatus;
  error: Error | undefined;
  messages: UI_MESSAGE[];
  pushMessage: (message: UI_MESSAGE) => void;
  popMessage: () => void;
  replaceMessage: (index: number, message: UI_MESSAGE) => void;
  /**
   * Experimental. Messages that are waiting to be sent when
   * `experimental_queue` is enabled. States that don't implement it keep the
   * queue in the chat, without change notifications.
   */
  experimental_queuedMessages?: UI_MESSAGE[];
  snapshot: <T>(thing: T) => T;
}
type ChatOnErrorCallback = (error: Error) => void;
type ChatOnToolCallCallback<UI_MESSAGE extends UIMessage = UIMessage> = (options: {
  toolCall: InferUIMessageToolCall<UI_MESSAGE>;
}) => void | PromiseLike<void>;
type ChatOnDataCallback<UI_MESSAGE extends UIMessage> = (dataPart: DataUIPart<InferUIMessageData<UI_MESSAGE>>) => void;
/**
 * Function that is called when the assistant response has finished streaming.
 *
 * @param message The assistant message that was streamed.
 * @param messages The full chat history, including the assistant message.
 *
 * @param isAbort Indicates whether the request has been aborted.
 * @param isDisconnect Indicates whether the request has been ended by a network error.
 * @param isError Indicates whether the request has been ended by an error.
 * @param finishReason The reason why the generation finished.
 */
type ChatOnFinishCallback<UI_MESSAGE extends UIMessage> = (options: {
  message: UI_MESSAGE;
  messages: UI_MESSAGE[];
  isAbort: boolean;
  isDisconnect: boolean;
  isError: boolean;
  finishReason?: FinishReason;
}) => void;
interface ChatInit<UI_MESSAGE extends UIMessage> {
  /**
   * A unique identifier for the chat. If not provided, a random one will be
   * generated when first accessed.
   */
  id?: string;
  messageMetadataSchema?: FlexibleSchema<UI_MESSAGE['metadata']>;
  dataPartSchemas?: UIDataTypesToSchemas<InferUIMessageData<UI_MESSAGE>>;
  messages?: UI_MESSAGE[];
  /**
   * A way to provide a function that is going to be used for ids for messages and the chat.
   * If not provided the default AI SDK `generateId` is used.
   */
  generateId?: IdGenerator;
  transport?: ChatTransport<UI_MESSAGE>;
  /**
   * Callback function to be called when an error is encountered.
   */
  onError?: ChatOnErrorCallback;
  /**
   * Optional callback function that is invoked when a tool call is received.
   * Intended for automatic client-side tool execution.
   *
   * To add the tool output, call `addToolOutput` without awaiting it inside
   * this callback. The callback's return value is not used.
   */
  onToolCall?: ChatOnToolCallCallback<UI_MESSAGE>;
  /**
   * Function that is called when the assistant response has finished streaming.
   */
  onFinish?: ChatOnFinishCallback<UI_MESSAGE>;
  /**
   * Optional callback function that is called when a data part is received.
   *
   * @param data The data part that was received.
   */
  onData?: ChatOnDataCallback<UI_MESSAGE>;
  /**
   * When provided, this function will be called when the stream is finished or a tool call is added
   * to determine if the current messages should be resubmitted.
   */
  sendAutomaticallyWhen?: (options: {
    messages: UI_MESSAGE[];
  }) => boolean | PromiseLike<boolean>;
  /**
   * Experimental. Queue messages that are sent while a response is in progress
   * or while the assistant waits for a tool result or approval, and send them
   * one at a time after each response finishes. Stopping, an error or an
   * interrupted response pauses the queue until the next message is sent.
   * Editing a message or regenerating clears the queue.
   *
   * @default false
   */
  experimental_queue?: boolean;
}
declare abstract class AbstractChat<UI_MESSAGE extends UIMessage> {
  private _id;
  get id(): string;
  readonly generateId: IdGenerator;
  protected state: ChatState<UI_MESSAGE>;
  private messageMetadataSchema;
  private dataPartSchemas;
  private readonly transport;
  private onError?;
  private onToolCall?;
  private onFinish?;
  private onData?;
  private sendAutomaticallyWhen?;
  private queueEnabled;
  private queuedMessagesFallback;
  private queuedMessageOptions;
  private isQueuePaused;
  private pendingAutomaticDecisions;
  private deferredApprovalSend;
  private pendingMessagePreparations;
  private pendingApprovalMessageId;
  private interruptedMessageIds;
  private activeResponse;
  private activeResumeRequest;
  private resumableStreamState;
  private jobExecutor;
  private activeStopCount;
  private stopGeneration;
  constructor({ generateId, id, transport, messageMetadataSchema, dataPartSchemas, state, onError, onToolCall, onFinish, onData, sendAutomaticallyWhen, experimental_queue }: Omit<ChatInit<UI_MESSAGE>, 'messages'> & {
    state: ChatState<UI_MESSAGE>;
  });
  /**
   * Hook status:
   *
   * - `submitted`: The message has been sent to the API and we're awaiting the start of the response stream.
   * - `streaming`: The response is actively streaming in from the API, receiving chunks of data.
   * - `ready`: The full response has been received and processed; a new user message can be submitted.
   * - `error`: An error occurred during the API request, preventing successful completion.
   */
  get status(): ChatStatus;
  protected setStatus({ status, error }: {
    status: ChatStatus;
    error?: Error;
  }): void;
  get error(): Error | undefined;
  get messages(): UI_MESSAGE[];
  get lastMessage(): UI_MESSAGE | undefined;
  /**
   * Experimental. Messages that wait to be sent when `experimental_queue` is
   * enabled, in the order they will be sent.
   */
  get experimental_queuedMessages(): UI_MESSAGE[];
  private setQueuedMessages;
  /**
   * Experimental. Removes a queued message so it is not sent.
   */
  experimental_removeQueuedMessage: (id: string) => void;
  /**
   * Experimental. Stops the response in progress and sends the queued message
   * with the given id next. The rest of the queue is sent after it.
   */
  experimental_sendQueuedMessageNow: (id: string) => Promise<void>;
  private resumeQueue;
  private clearQueueForHistoryChange;
  private isRequestInProgress;
  private isWaitingForUser;
  private hasUnsentApprovalResponse;
  private settleQueue;
  set messages(messages: UI_MESSAGE[]);
  /**
   * Appends or replaces a user message to the chat list. This triggers the API call to fetch
   * the assistant's response.
   *
   * If a messageId is provided, the message will be replaced.
   */
  sendMessage: (message?: (CreateUIMessage<UI_MESSAGE> & {
    text?: never;
    files?: never;
    messageId?: string;
  }) | {
    text: string;
    files?: FileList | FileUIPart[];
    metadata?: InferUIMessageMetadata<UI_MESSAGE>;
    parts?: never;
    messageId?: string;
  } | {
    files: FileList | FileUIPart[];
    metadata?: InferUIMessageMetadata<UI_MESSAGE>;
    parts?: never;
    messageId?: string;
  }, options?: ChatRequestOptions) => Promise<void>;
  /**
   * Regenerate the assistant message with the provided message id.
   * If no message id is provided, the last assistant message will be regenerated.
   */
  regenerate: ({ messageId, ...options }?: {
    messageId?: string;
  } & ChatRequestOptions) => Promise<void>;
  /**
   * Attempt to resume an ongoing streaming response.
   */
  resumeStream: (options?: ChatRequestOptions) => Promise<void>;
  /**
   * Clear the error state and set the status to ready if the chat is in an error state.
   */
  clearError: () => void;
  addToolApprovalResponse: ChatAddToolApproveResponseFunction;
  addToolOutput: ChatAddToolOutputFunction<UI_MESSAGE>;
  /** @deprecated Use addToolOutput */
  addToolResult: ChatAddToolOutputFunction<UI_MESSAGE>;
  /**
   * Abort the current request, keep the generated tokens if any, and wait for
   * the request pipeline to finish.
   */
  stop: () => Promise<void>;
  /**
   * Stops active work and releases resources owned by the chat transport.
   */
  dispose: () => Promise<void>;
  private shouldSendAutomatically;
  private runAutomaticRequest;
  private makeRequestForToolApproval;
  private makeRequest;
  private makeRequestImpl;
}
declare function convertFileListToFileUIParts(files: FileList | undefined): Promise<Array<FileUIPart>>;
type PrepareSendMessagesRequest<UI_MESSAGE extends UIMessage> = (options: {
  id: string;
  messages: UI_MESSAGE[];
  requestMetadata: unknown;
  body: Record<string, any> | undefined;
  credentials: RequestCredentials | undefined;
  headers: HeadersInit | undefined;
  api: string;
} & {
  trigger: 'submit-message' | 'regenerate-message';
  messageId: string | undefined;
}) => {
  body: object;
  headers?: HeadersInit;
  credentials?: RequestCredentials;
  api?: string;
} | PromiseLike<{
  body: object;
  headers?: HeadersInit;
  credentials?: RequestCredentials;
  api?: string;
}>;
type PrepareReconnectToStreamRequest = (options: {
  id: string;
  requestMetadata: unknown;
  body: Record<string, any> | undefined;
  credentials: RequestCredentials | undefined;
  headers: HeadersInit | undefined;
  api: string;
}) => {
  headers?: HeadersInit;
  credentials?: RequestCredentials;
  api?: string;
} | PromiseLike<{
  headers?: HeadersInit;
  credentials?: RequestCredentials;
  api?: string;
}>;
/**
 * Options for the `HttpChatTransport` class.
 *
 * @param UI_MESSAGE - The type of message to be used in the chat.
 */
type HttpChatTransportInitOptions<UI_MESSAGE extends UIMessage> = {
  /**
   * The API URL to be used for the chat transport.
   * Defaults to '/api/chat'.
   */
  api?: string;
  /**
   * The credentials mode to be used for the fetch request.
   * Possible values are: 'omit', 'same-origin', 'include'.
   * Defaults to 'same-origin'.
   */
  credentials?: Resolvable<RequestCredentials>;
  /**
   * HTTP headers to be sent with the API request.
   */
  headers?: Resolvable<Record<string, string> | Headers>;
  /**
   * Extra body object to be sent with the API request.
   * @example
   * Send a `sessionId` to the API along with the messages.
   * ```js
   * useChat({
   *   body: {
   *     sessionId: '123',
   *   }
   * })
   * ```
   */
  body?: Resolvable<object>;
  /**
   * Custom fetch implementation. You can use it as a middleware to intercept requests,
   * or to provide a custom fetch implementation for e.g. testing.
   */
  fetch?: FetchFunction;
  /**
   * When a function is provided, it will be used
   * to prepare the request body for the chat API. This can be useful for
   * customizing the request body based on the messages and data in the chat.
   */
  prepareSendMessagesRequest?: PrepareSendMessagesRequest<UI_MESSAGE>;
  /**
   * When a function is provided, it will be used
   * to prepare the reconnect request for the chat API. This can be useful for
   * customizing the request based on the chat session.
   */
  prepareReconnectToStreamRequest?: PrepareReconnectToStreamRequest;
};
declare abstract class HttpChatTransport<UI_MESSAGE extends UIMessage> implements ChatTransport<UI_MESSAGE> {
  protected api: string;
  protected credentials: HttpChatTransportInitOptions<UI_MESSAGE>['credentials'];
  protected headers: HttpChatTransportInitOptions<UI_MESSAGE>['headers'];
  protected body: HttpChatTransportInitOptions<UI_MESSAGE>['body'];
  protected fetch?: FetchFunction;
  protected prepareSendMessagesRequest?: PrepareSendMessagesRequest<UI_MESSAGE>;
  protected prepareReconnectToStreamRequest?: PrepareReconnectToStreamRequest;
  constructor({ api, credentials, headers, body, fetch, prepareSendMessagesRequest, prepareReconnectToStreamRequest }: HttpChatTransportInitOptions<UI_MESSAGE>);
  sendMessages({ abortSignal, ...options }: Parameters<ChatTransport<UI_MESSAGE>['sendMessages']>[0]): Promise<ReadableStream<UIMessageChunk>>;
  reconnectToStream(options: Parameters<ChatTransport<UI_MESSAGE>['reconnectToStream']>[0]): Promise<ReadableStream<UIMessageChunk> | null>;
  protected abstract processResponseStream(stream: ReadableStream<Uint8Array>): ReadableStream<UIMessageChunk>;
}
declare class DefaultChatTransport<UI_MESSAGE extends UIMessage> extends HttpChatTransport<UI_MESSAGE> {
  readonly resumeStreamIsReplay: boolean;
  constructor({ resumeStreamIsReplay, ...options }?: HttpChatTransportInitOptions<UI_MESSAGE> & {
    /**
     * Whether resumed streams replay the response from the beginning.
     * Defaults to true. Set to false for endpoints that only continue the
     * interrupted response, even when they emit a start chunk.
     */
    resumeStreamIsReplay?: boolean;
  });
  protected processResponseStream(stream: ReadableStream<Uint8Array>): ReadableStream<UIMessageChunk>;
}
/**
 * Check if the last message is an assistant message with completed tool call approvals.
 * The last step of the message must have at least one tool approval response and
 * all tool approvals must have a response.
 */
declare function lastAssistantMessageIsCompleteWithApprovalResponses({ messages }: {
  messages: UIMessage[];
}): boolean;
/**
 * Check if the last message is an assistant message with completed tool calls.
 * The last step of the message must have at least one tool invocation and
 * all tool invocations must have a result. Completed model text may follow
 * the tool invocation because client-side tool results update parts in place,
 * but trailing text without a completed stream state prevents resubmission.
 */
declare function lastAssistantMessageIsCompleteWithToolCalls({ messages }: {
  messages: UIMessage[];
}): boolean;
declare class TextStreamChatTransport<UI_MESSAGE extends UIMessage> extends HttpChatTransport<UI_MESSAGE> {
  constructor(options?: HttpChatTransportInitOptions<UI_MESSAGE>);
  protected processResponseStream(stream: ReadableStream<Uint8Array>): ReadableStream<UIMessageChunk>;
}
type WebSocketChatTransportSendRequest<UI_MESSAGE extends UIMessage = UIMessage> = {
  type: 'send';
  requestId: string;
  id: string;
  trigger: 'submit-message' | 'regenerate-message';
  messageId: string | undefined;
  messages: UI_MESSAGE[];
  headers: Record<string, string>;
  body: object;
  metadata: unknown;
};
type WebSocketChatTransportResumeRequest = {
  type: 'resume';
  requestId: string;
  id: string;
  /** Omitted by this transport to request a complete UI message replay. */
  lastSequence: number | undefined;
  headers: Record<string, string>;
  body: object;
  metadata: unknown;
};
type WebSocketChatTransportAbortRequest = {
  type: 'abort';
  requestId: string;
};
/**
 * A client-to-server frame used by `WebSocketChatTransport`.
 */
type WebSocketChatTransportRequest<UI_MESSAGE extends UIMessage = UIMessage> = WebSocketChatTransportSendRequest<UI_MESSAGE> | WebSocketChatTransportResumeRequest | WebSocketChatTransportAbortRequest;
/**
 * A server-to-client frame used by `WebSocketChatTransport`.
 */
type WebSocketChatTransportResponse = {
  type: 'start';
  requestId: string;
} | {
  type: 'chunk';
  requestId: string;
  sequence: number;
  chunk: UIMessageChunk;
} | {
  type: 'end';
  requestId: string;
} | {
  type: 'error';
  requestId: string;
  errorText?: string;
} | {
  type: 'no-active';
  requestId: string;
};
type SafeValidateWebSocketChatTransportRequestResult<UI_MESSAGE extends UIMessage> = {
  success: true;
  data: WebSocketChatTransportRequest<UI_MESSAGE>;
} | {
  success: false;
  error: Error;
};
type PrepareWebSocketChatTransportSendMessagesRequest<UI_MESSAGE extends UIMessage> = (options: {
  id: string;
  messages: UI_MESSAGE[];
  requestMetadata: unknown;
  body: object;
  headers: Record<string, string>;
  trigger: 'submit-message' | 'regenerate-message';
  messageId: string | undefined;
}) => {
  messages?: UI_MESSAGE[];
  body?: object;
  headers?: HeadersInit;
} | PromiseLike<{
  messages?: UI_MESSAGE[];
  body?: object;
  headers?: HeadersInit;
}>;
type PrepareWebSocketChatTransportReconnectToStreamRequest = (options: {
  id: string;
  requestMetadata: unknown;
  body: object;
  headers: Record<string, string>;
}) => {
  body?: object;
  headers?: HeadersInit;
} | PromiseLike<{
  body?: object;
  headers?: HeadersInit;
}>;
/**
 * Options for `WebSocketChatTransport`.
 */
type WebSocketChatTransportInitOptions<UI_MESSAGE extends UIMessage> = {
  /**
   * WebSocket endpoint URL. HTTP(S) URLs are converted to WS(S), and relative
   * URLs are resolved against the current browser location.
   */
  url: string;
  /**
   * Optional WebSocket subprotocols used during the connection handshake.
   */
  protocols?: string | string[];
  /**
   * Query parameters appended when a new connection is opened.
   */
  params?: Resolvable<Record<string, string>>;
  /**
   * Headers included in each application-level request frame.
   *
   * Browser WebSocket APIs cannot set handshake headers. Use cookies, query
   * parameters, or subprotocols for handshake authentication.
   */
  headers?: Resolvable<Record<string, string> | Headers>;
  /**
   * Extra application data included in each send and resume request.
   */
  body?: Resolvable<object>;
  /**
   * Custom WebSocket implementation, for example the `ws` package in Node.js.
   */
  webSocket?: WebSocketConstructor;
  /**
   * Customizes send request frames before they are transmitted.
   */
  prepareSendMessagesRequest?: PrepareWebSocketChatTransportSendMessagesRequest<UI_MESSAGE>;
  /**
   * Customizes resume request frames before they are transmitted.
   */
  prepareReconnectToStreamRequest?: PrepareWebSocketChatTransportReconnectToStreamRequest;
};
/**
 * Validates an untrusted client-to-server WebSocket chat frame.
 */
declare function safeValidateWebSocketChatTransportRequest<UI_MESSAGE extends UIMessage = UIMessage>({ value }: {
  value: unknown;
}): Promise<SafeValidateWebSocketChatTransportRequestResult<UI_MESSAGE>>;
/**
 * A `ChatTransport` that multiplexes correlated UI message streams over one
 * persistent WebSocket connection.
 *
 * The server must implement the protocol represented by
 * `WebSocketChatTransportRequest` and `WebSocketChatTransportResponse`.
 */
declare class WebSocketChatTransport<UI_MESSAGE extends UIMessage> implements ChatTransport<UI_MESSAGE> {
  readonly resumeStreamIsReplay = true;
  private readonly url;
  private readonly protocols?;
  private readonly params?;
  private readonly headers?;
  private readonly body?;
  private readonly webSocket?;
  private readonly prepareSendMessagesRequest?;
  private readonly prepareReconnectToStreamRequest?;
  private connection?;
  private readonly activeRequests;
  private sendQueue;
  constructor(options: WebSocketChatTransportInitOptions<UI_MESSAGE>);
  sendMessages({ abortSignal, ...options }: Parameters<ChatTransport<UI_MESSAGE>['sendMessages']>[0]): Promise<ReadableStream<UIMessageChunk>>;
  reconnectToStream(options: Parameters<ChatTransport<UI_MESSAGE>['reconnectToStream']>[0]): Promise<ReadableStream<UIMessageChunk> | null>;
  /**
   * Closes the current connection and errors any active response streams.
   * A later request opens a new connection.
   */
  close(): void;
  private throwIfAborted;
  private getSocket;
  private initializeConnection;
  private buildUrl;
  private waitForConnection;
  private resolveConnection;
  private rejectConnection;
  private terminateConnection;
  private createActiveRequest;
  private abortRequest;
  private cleanupRequest;
  private failRequest;
  private failAllRequests;
  private resolveResumeStream;
  private validateResponseChunk;
  private handleResponseFrame;
  private sendFrame;
}
type CompletionRequestOptions<BODY extends object = object> = {
  /**
   * An optional object of headers to be passed to the API endpoint.
   */
  headers?: Record<string, string> | Headers;
  /**
   * An optional object to be passed to the API endpoint.
   */
  body?: BODY;
};
type UseCompletionOptions<BODY extends object = object> = {
  /**
   * The API endpoint that accepts a `{ prompt: string }` object and returns
   * a stream of tokens of the AI completion response. Defaults to `/api/completion`.
   */
  api?: string;
  /**
   * A unique identifier for the completion. If not provided, a random one will be
   * generated. When provided, the `useCompletion` hook with the same `id` will
   * have shared states across components.
   */
  id?: string;
  /**
   * Initial prompt input of the completion.
   */
  initialInput?: string;
  /**
   * Initial completion result. Useful to load an existing history.
   */
  initialCompletion?: string;
  /**
   * Callback function to be called when the completion is finished streaming.
   */
  onFinish?: (prompt: string, completion: string) => void;
  /**
   * Callback function to be called when an error is encountered.
   */
  onError?: (error: Error) => void;
  /**
   * The credentials mode to be used for the fetch request.
   * Possible values are: 'omit', 'same-origin', 'include'.
   * Defaults to 'same-origin'.
   */
  credentials?: RequestCredentials;
  /**
   * HTTP headers to be sent with the API request.
   */
  headers?: Record<string, string> | Headers;
  /**
   * Extra body object to be sent with the API request.
   * @example
   * Send a `sessionId` to the API along with the prompt.
   * ```js
   * useCompletion({
   *   body: {
   *     sessionId: '123',
   *   }
   * })
   * ```
   */
  body?: BODY;
  /**
   * Streaming protocol that is used. Defaults to `data`.
   */
  streamProtocol?: 'data' | 'text';
  /**
   * Custom fetch implementation. You can use it as a middleware to intercept requests,
   * or to provide a custom fetch implementation for e.g. testing.
   */
  fetch?: FetchFunction;
};
type SafeValidateUIMessagesResult<UI_MESSAGE extends UIMessage> = {
  success: true;
  data: Array<UI_MESSAGE>;
} | {
  success: false;
  error: Error;
};
type ValidateUIMessagesOptions<UI_MESSAGE extends UIMessage> = {
  messages: unknown;
  metadataSchema?: FlexibleSchema<UIMessage['metadata']>;
  dataSchemas?: { [NAME in keyof InferUIMessageData<UI_MESSAGE> & string]?: FlexibleSchema<InferUIMessageData<UI_MESSAGE>[NAME]>; };
  tools?: { [NAME in keyof InferUIMessageTools<UI_MESSAGE> & string]?: Tool<InferUIMessageTools<UI_MESSAGE>[NAME]['input'], InferUIMessageTools<UI_MESSAGE>[NAME]['output']> | {
    inputSchema: FlexibleSchema<InferUIMessageTools<UI_MESSAGE>[NAME]['input']>;
    outputSchema?: FlexibleSchema<InferUIMessageTools<UI_MESSAGE>[NAME]['output']>;
  }; };
  experimental_refineToolInput?: { [NAME in keyof InferUIMessageTools<UI_MESSAGE> & string]?: (input: InferUIMessageTools<UI_MESSAGE>[NAME]['input']) => MaybePromiseLike<InferUIMessageTools<UI_MESSAGE>[NAME]['input']>; };
};
/**
 * Validates a list of UI messages like `validateUIMessages`,
 * but instead of throwing it returns `{ success: true, data }`
 * or `{ success: false, error }`.
 */
declare function safeValidateUIMessages<UI_MESSAGE extends UIMessage>(options: ValidateUIMessagesOptions<UI_MESSAGE>): Promise<SafeValidateUIMessagesResult<UI_MESSAGE>>;
/**
 * Validates a list of UI messages.
 *
 * Metadata, data parts, and generic tool call structures are only validated if
 * the corresponding schemas are provided. Otherwise, they are assumed to be
 * valid.
 */
declare function validateUIMessages<UI_MESSAGE extends UIMessage>(options: ValidateUIMessagesOptions<UI_MESSAGE>): Promise<Array<UI_MESSAGE>>;
interface UIMessageStreamWriter<UI_MESSAGE extends UIMessage = UIMessage> {
  /**
   * Appends a data stream part to the stream.
   */
  write(part: InferUIMessageChunk<UI_MESSAGE>): void;
  /**
   * Merges the contents of another stream to this stream.
   */
  merge(stream: ReadableStream<InferUIMessageChunk<UI_MESSAGE>>): void;
  /**
   * Error handler that is used by the data stream writer.
   * This is intended for forwarding when merging streams
   * to prevent duplicated error masking.
   */
  onError: ErrorHandler | undefined;
}
interface UIMessageStreamWriterWithOutcome<UI_MESSAGE extends UIMessage = UIMessage> extends UIMessageStreamWriter<UI_MESSAGE> {
  /**
   * Declares the operation-level outcome of the composed stream.
   *
   * The first outcome declared through this method is retained. Fatal
   * execution, merge, error-handling, or downstream processing failures
   * override declared outcomes. Declaring an outcome does not write a chunk or
   * close the stream.
   */
  setOutcome(outcome: UIMessageStreamOutcome): void;
}
/**
 * Creates a UI message stream that can be used to send messages to the client.
 *
 * @param options.execute - A function that is called with a writer to write UI message chunks to the stream.
 * @param options.onError - A function that extracts an error message from an error. Defaults to `() => 'An error occurred.'` so server-side error details are not leaked to the client; supply your own to surface richer messages.
 * @param options.originalMessages - The original messages. If provided, persistence mode is assumed
 *   and a message ID is provided for the response message.
 * @param options.onStepEnd - A callback that is called when each step ends. Useful for persisting intermediate messages.
 * @param options.onStepFinish - Deprecated alias for `onStepEnd`.
 * @param options.onEnd - A callback that is called when the stream ends.
 * @param options.onFinish - Deprecated alias for `onEnd`.
 * @param options.generateId - A function that generates a unique ID. Defaults to the built-in ID generator.
 *
 * @returns A `ReadableStream` of UI message chunks.
 */
declare function createUIMessageStream<UI_MESSAGE extends UIMessage>({ execute, onError, // prevent leaking server error details to the client by default
  originalMessages, onStepEnd, onStepFinish, onEnd, onFinish, generateId }: {
  execute: (options: {
    writer: UIMessageStreamWriterWithOutcome<UI_MESSAGE>;
  }) => Promise<void> | void;
  onError?: (error: unknown) => string;
  /**
   * The original messages. If they are provided, persistence mode is assumed,
   * and a message ID is provided for the response message.
   */
  originalMessages?: UI_MESSAGE[];
  /**
   * Callback that is called when each step ends during multi-step agent runs.
   */
  onStepEnd?: UIMessageStreamOnStepEndCallback<UI_MESSAGE>;
  /**
   * Callback that is called when each step ends during multi-step agent runs.
   *
   * @deprecated Use `onStepEnd` instead.
   */
  onStepFinish?: UIMessageStreamOnStepFinishCallback<UI_MESSAGE>;
  onEnd?: UIMessageStreamOnEndCallback<UI_MESSAGE>;
  /**
   * @deprecated Use `onEnd` instead.
   */
  onFinish?: UIMessageStreamOnEndCallback<UI_MESSAGE>;
  generateId?: IdGenerator;
}): ReadableStream<InferUIMessageChunk<UI_MESSAGE>>;
/**
 * Creates a Response object from a UI message stream.
 * The stream is transformed to Server-Sent Events (SSE) format.
 *
 * @param options.status - The HTTP status code for the response.
 * @param options.statusText - The HTTP status text for the response.
 * @param options.headers - Additional HTTP headers to include in the response.
 * @param options.stream - The UI message chunk stream to send.
 * @param options.keepAliveMs - Optional interval for sending SSE keep-alive comments.
 * @param options.consumeSseStream - Optional callback to consume a copy of the SSE stream independently.
 *
 * @returns A `Response` object with the UI message stream as the body.
 */
declare function createUIMessageStreamResponse(options: UIMessageStreamResponseInit & {
  stream: ReadableStream<UIMessageChunk>;
}): Response;
/**
 * Pipes a UI message stream to a Node.js ServerResponse object.
 * The stream is transformed to Server-Sent Events (SSE) format.
 *
 * @param options.response - The Node.js ServerResponse object to write to.
 * @param options.status - The HTTP status code for the response.
 * @param options.statusText - The HTTP status text for the response.
 * @param options.headers - Additional HTTP headers to include in the response.
 * @param options.stream - The UI message chunk stream to send.
 * @param options.keepAliveMs - Optional interval for sending SSE keep-alive comments.
 * @param options.consumeSseStream - Optional callback to consume a copy of the SSE stream independently.
 * @returns A promise that resolves when the stream has been written.
 */
declare function pipeUIMessageStreamToResponse(options: {
  response: ServerResponse;
  stream: ReadableStream<UIMessageChunk>;
} & UIMessageStreamResponseInit): Promise<void>;
/**
 * Transforms a stream of `UIMessageChunk`s into an `AsyncIterableStream` of `UIMessage`s.
 *
 * @param options.message - The last assistant message to use as a starting point when the conversation is resumed. Otherwise undefined.
 * @param options.stream - The stream of `UIMessageChunk`s to read.
 * @param options.terminateOnError - Whether to terminate the stream if an error occurs.
 * @param options.onError - A function that is called when an error occurs.
 *
 * @returns An `AsyncIterableStream` of `UIMessage`s. Each stream part is a different state of the same message
 * as it is being completed.
 */
declare function readUIMessageStream<UI_MESSAGE extends UIMessage>({ message, stream, onError, terminateOnError }: {
  message?: UI_MESSAGE;
  stream: ReadableStream<UIMessageChunk>;
  onError?: (error: unknown) => void;
  terminateOnError?: boolean;
}): AsyncIterableStream<UI_MESSAGE>;
type ToUIMessageChunkOptions<TOOLS extends ToolSet = ToolSet, UI_MESSAGE extends UIMessage = UIMessage> = {
  tools?: TOOLS;
  sendReasoning?: boolean;
  sendSources?: boolean;
  sendStart?: boolean;
  sendFinish?: boolean;
  /**
   * Formats stream errors. Also formats invalid tool calls and
   * application-executed tool errors when `redactToolErrors` is enabled.
   * Provider-executed tool execution errors bypass this callback so their
   * original error data survives model-message round trips.
   */
  onError?: (error: unknown) => string;
  /**
   * Replace the error text of failed tool calls with the result of `onError`.
   * Defaults to `true` when `onError` is provided and to `false` otherwise.
   */
  redactToolErrors?: boolean;
  messageMetadata?: InferUIMessageMetadata<UI_MESSAGE>;
  responseMessageId?: string;
};
/**
 * Converts a single `TextStreamPart` (as emitted by `streamText`'s
 * `stream`) into a `UIMessageChunk`.
 *
 * Returns `undefined` for stream parts that do not produce UI message chunks.
 */
declare function toUIMessageChunk<TOOLS extends ToolSet = ToolSet, UI_MESSAGE extends UIMessage = UIMessage>(part: TextStreamPart<TOOLS>, { tools, sendReasoning, sendSources, sendStart, sendFinish, onError: onErrorOption, redactToolErrors, messageMetadata, responseMessageId }?: ToUIMessageChunkOptions<TOOLS, UI_MESSAGE>): InferUIMessageChunk<UI_MESSAGE> | undefined;
/**
 * Converts a stream of `TextStreamPart<TOOLS>` chunks (as emitted by
 * `streamText`'s `stream`) into a stream of `UIMessageChunk`s suitable for
 * UI message streaming, including response message ID injection and
 * step and stream end callbacks.
 */
declare function toUIMessageStream<TOOLS extends ToolSet = ToolSet, UI_MESSAGE extends UIMessage = UIMessage>({ stream, tools, sendReasoning, sendSources, sendStart, sendFinish, onError, redactToolErrors, messageMetadata, originalMessages, generateMessageId, onStepEnd, onStepFinish, onEnd, onFinish }: {
  stream: ReadableStream<TextStreamPart<TOOLS>>;
  tools?: TOOLS;
} & UIMessageStreamOptions<UI_MESSAGE>): ReadableStream<InferUIMessageChunk<UI_MESSAGE>>;
declare const UI_MESSAGE_STREAM_HEADERS: {
  'content-type': string;
  'cache-control': string;
  connection: string;
  'x-vercel-ai-ui-message-stream': string;
  'x-accel-buffering': string;
};
/**
 * @deprecated Use `UIMessageStreamOnEndCallback` instead.
 */
type UIMessageStreamOnFinishCallback<UI_MESSAGE extends UIMessage> = UIMessageStreamOnEndCallback<UI_MESSAGE>;
declare const symbol$1: unique symbol;
declare class InvalidArgumentError extends AISDKError {
  private readonly [symbol$1];
  readonly parameter: string;
  readonly value: unknown;
  constructor({ parameter, value, message }: {
    parameter: string;
    value: unknown;
    message: string;
  });
  static isInstance(error: unknown): error is InvalidArgumentError;
}
declare const symbol: unique symbol;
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
declare class UIMessageStreamError extends AISDKError {
  private readonly [symbol];
  /**
   * The type of chunk that caused the error (e.g., 'text-delta', 'reasoning-end').
   */
  readonly chunkType: string;
  /**
   * The ID associated with the failing chunk (part ID or toolCallId), or an
   * empty string when the chunk does not have an ID.
   */
  readonly chunkId: string;
  constructor({ chunkType, chunkId, message }: {
    chunkType: string;
    chunkId: string;
    message: string;
  });
  static isInstance(error: unknown): error is UIMessageStreamError;
}
/**
 * Performs a deep-equal comparison of two parsed JSON objects.
 *
 * @param {any} obj1 - The first object to compare.
 * @param {any} obj2 - The second object to compare.
 * @returns {boolean} - Returns true if the two objects are deeply equal, false otherwise.
 */
declare function isDeepEqualData(obj1: any, obj2: any): boolean;
declare function parsePartialJson(jsonText: string | undefined): Promise<{
  value: JSONValue$1 | undefined;
  state: 'undefined-input' | 'successful-parse' | 'repaired-parse' | 'failed-parse';
}>;
export { InferUIDataParts as $, ImageModelProviderMetadata as $a, LanguageModelCallOptions as $i, UIMessageStreamOutcome as $n, TypedToolError as $r, ToolsContextSettings as $t, WebSocketChatTransportSendRequest as A, addLanguageModelUsage as Aa, SystemModelMessage as Ai, TextStreamToolResultPart as An, isDynamicToolUIPart as Ar, GenerateTextOnStepStartCallback as At, convertFileListToFileUIParts as B, LanguageModelResponseMetadata as Ba, Prompt as Bi, SteeringRun as Bn, ModelInfo as Br, output_d_exports as Bt, SafeValidateWebSocketChatTransportRequestResult as C, LogWarningsFunction as Ca, AssistantContent as Ci, TextStreamReasoningDeltaPart as Cn, UIToolInvocation as Cr, GenerateTextOnAbortCallback as Ct, WebSocketChatTransportRequest as D, EmbeddingModelUsage as Da, FilePart as Di, TextStreamToolApprovalResponsePart as Dn, getToolOrDynamicToolName as Dr, GenerateTextOnStepEndCallback as Dt, WebSocketChatTransportInitOptions as E, Warning as Ea, DataContent as Ei, TextStreamToolApprovalRequestPart as En, getToolName as Er, GenerateTextOnStartCallback as Et, DefaultChatTransport as F, SpeechModelResponseMetadata as Fa, ToolResultPart as Fi, isLoopFinished as Fn, isTextUIPart as Fr, OnFinishEvent as Ft, ChatOnDataCallback as G, CallWarningRegistry as Ga, userModelMessageSchema as Gi, InferPartialOutput as Gn, StepResult as Gr, StreamTextOnEndCallback as Gt, ChatAddToolApproveResponseFunction as H, LanguageModelRequestMetadata as Ha, modelMessageSchema as Hi, StaticToolOutputDenied as Hn, OnLanguageModelCallStartCallback as Hr, StreamTextInclude as Ht, HttpChatTransport as I, SpeechModel as Ia, UserContent as Ii, isStepCount as In, isToolOutputErrorUIPart as Ir, OnStartEvent as It, ChatOnToolCallCallback as J, Source as Ja, getChunkTimeoutMs as Ji, createAsyncIterableStream as Jn, DynamicToolResult as Jr, StreamTextOnErrorRetryCallback as Jt, ChatOnErrorCallback as K, FinishReason as Ka, RequestOptions as Ki, ErrorHandler as Kn, StepResultPerformance as Kr, StreamTextOnErrorCallback as Kt, HttpChatTransportInitOptions as L, ProviderReference as La, UserModelMessage as Li, Steering as Ln, isToolUIPart as Lr, OnStepFinishEvent as Lt, TextStreamChatTransport as M, createNullLanguageModelUsage as Ma, ToolCallPart as Mi, StoppedBy as Mn, isReasoningFileUIPart as Mr, GenerateTextStepEndEvent as Mt, lastAssistantMessageIsCompleteWithToolCalls as N, TranscriptionModelResponseMetadata as Na, ToolContent as Ni, StopCondition as Nn, isReasoningUIPart as Nr, GenerateTextStepErrorEvent as Nt, WebSocketChatTransportResponse as O, ImageModelUsage as Oa, ImagePart as Oi, TextStreamToolCallPart as On, isCustomContentUIPart as Or, GenerateTextOnStepErrorCallback as Ot, lastAssistantMessageIsCompleteWithApprovalResponses as P, TranscriptionModel as Pa, ToolModelMessage as Pi, hasToolCall as Pn, isStaticToolUIPart as Pr, GenerateTextStepStartEvent as Pt, CreateUIMessage as Q, ImageModel as Qa, getTotalTimeoutMs as Qi, UIMessageStreamOnEndCallback as Qn, StaticToolError as Qr, ToolsContextParameter as Qt, PrepareReconnectToStreamRequest as R, Provider as Ra, convertDataContentToBase64String as Ri, SteeringNotDeliveredReason as Rn, LanguageModelCallEndEvent as Rr, OnStepStartEvent as Rt, PrepareWebSocketChatTransportSendMessagesRequest as S, EmbeddingModelCallStartEvent as Sa, GenerateObjectStepStartEvent as Si, TextStreamPart as Sn, UITool as Sr, GenerateTextEndEvent as St, WebSocketChatTransportAbortRequest as T, JSONSchema7 as Ta, CallSettings as Ti, TextStreamTextDeltaPart as Tn, getStaticToolName as Tr, GenerateTextOnFinishCallback as Tt, ChatAddToolOutputFunction as U, LanguageModelMiddleware as Ua, systemModelMessageSchema as Ui, TypedToolOutputDenied as Un, DefaultStepResult as Ur, StreamTextOnAbortCallback as Ut, AbstractChat as V, ResponseMessage as Va, assistantModelMessageSchema as Vi, createSteering as Vn, OnLanguageModelCallEndCallback as Vr, StreamTextEndEvent as Vt, ChatInit as W, CallWarning as Wa, toolModelMessageSchema as Wi, InferCompleteOutput as Wn, OutputChunkTimingStats as Wr, StreamTextOnChunkCallback as Wt, ChatState as X, JSONValue as Xa, getStepTimeoutMs as Xi, UIMessageStreamOnStepFinishCallback as Xn, TypedToolResult as Xr, streamText as Xt, ChatRequestOptions as Y, ToolChoice as Ya, getFirstChunkTimeoutMs as Yi, UIMessageStreamResponseInit as Yn, StaticToolResult as Yr, StreamTextTransform as Yt, ChatStatus as Z, ImageModelMiddleware as Za, getToolTimeoutMs as Zi, UIMessageStreamOnStepEndCallback as Zn, DynamicToolError as Zr, streamTextLowMemory as Zt, safeValidateUIMessages as _, DownloadFunction as _a, StandardizedPrompt as _i, PrepareStepFunction as _n, ToolOutputErrorUIPart as _r, RerankEndEvent as _t, UIMessageStreamOnFinishCallback as a, ExtractionModel as aa, ReasoningFileOutput as ai, ToolExecutionEndEvent as an, DynamicToolUIPart as ar, InferTelemetryEvent as at, UseCompletionOptions as b, EmbedStartEvent as ba, GenerateObjectStartEvent as bi, StreamTextResult as bn, UIMessage as br, RerankingModelCallStartEvent as bt, ToUIMessageChunkOptions as c, DecideEndEvent as ca, Experimental_GeneratedImage as ci, ToolCallRepairFunction as cn, InferUITool as cr, AI_SDK_TELEMETRY_TRACING_CHANNEL as ct, pipeUIMessageStreamToResponse as d, DecisionModelCallStartEvent as da, IncludedContext as di, Experimental_ToolCallers as dn, ReasoningUIPart as dr, StreamTranscriptionEndEvent as dt, ExtractEndEvent as ea, ToolApprovalResponseOutput as ei, ToolInputRefinement as en, EmbeddingModelMiddleware as eo, InferUIMessageChunk as er, UIDataPartSchemas as et, createUIMessageStreamResponse as f, DecisionAnswer as fa, IncludedToolsContext as fi, ResolvedToolCallers as fn, SourceDocumentUIPart as fr, StreamTranscriptionStartEvent as ft, SafeValidateUIMessagesResult as g, DecisionStatePart as ga, Callback as gi, ToolApprovalStatus as gn, TextUIPart as gr, GenerateSpeechStartEvent as gt, UIMessageStreamWriterWithOutcome as h, DecisionState as ha, ActiveTools as hi, ToolApprovalConfiguration as hn, StepStartUIPart as hr, GenerateSpeechEndEvent as ht, InvalidArgumentError as i, ExtractionAnswer as ia, TypedToolCall as ii, OnToolExecutionStartCallback as in, ProviderMetadata as io, DataUIPart as ir, DurableTelemetryEventContext as it, safeValidateWebSocketChatTransportRequest as j, asLanguageModelUsage as ja, TextPart as ji, UIMessageStreamOptions as jn, isFileUIPart as jr, GenerateTextStartEvent as jt, WebSocketChatTransportResumeRequest as k, LanguageModelUsage as ka, ModelMessage as ki, TextStreamToolErrorPart as kn, isDataUIPart as kr, GenerateTextOnStepFinishCallback as kt, toUIMessageChunk as l, DecideStartEvent as la, GeneratedFile as li, NoSuchToolError as ln, InferUITools as lr, TelemetryTracingChannelMessage as lt, UIMessageStreamWriter as m, DecisionResult as ma, DeepPartial as mi, SingleToolApprovalFunction as mn, SteeringMessageUIPart as mr, TranscriptionStartEvent as mt, isDeepEqualData as n, ExtractionModelCallEndEvent as na, DynamicToolCall as ni, OnToolCallStartEvent as nn, EmbeddingModel as no, uiMessageChunkSchema as nr, callCompletionApi as nt, UI_MESSAGE_STREAM_HEADERS as o, ExtractionResult as oa, ReasoningOutput as oi, ToolExecutionStartEvent as on, FileUIPart as or, Telemetry as ot, createUIMessageStream as p, DecisionModel as pa, TelemetryOptions as pi, GenericToolApprovalFunction as pn, SourceUrlUIPart as pr, TranscriptionEndEvent as pt, ChatOnFinishCallback as q, LanguageModel as qa, TimeoutConfiguration as qi, AsyncIterableStream as qn, ContentPart as qr, StreamTextOnErrorResult as qt, UIMessageStreamError as r, ExtractionModelCallStartEvent as ra, StaticToolCall as ri, OnToolExecutionEndCallback as rn, Citation as ro, CustomContentUIPart as rr, DurableTelemetryContext as rt, toUIMessageStream as s, ExtractionValue as sa, DefaultGeneratedFile as si, ToolOutput as sn, InferUIMessageData as sr, TelemetryDispatcher as st, parsePartialJson as t, ExtractStartEvent as ta, ToolApprovalRequestOutput as ti, OnToolCallFinishEvent as tn, Embedding as to, UIMessageChunk as tr, ChatTransport as tt, readUIMessageStream as u, DecisionModelCallEndEvent as ua, LanguageModelProviderOptionsInput as ui, InvalidToolInputError as un, ReasoningFileUIPart as ur, TelemetryTracingEventType as ut, validateUIMessages as v, createDefaultDownloadFunction as va, standardizePrompt as vi, PrepareStepResult as vn, ToolUIPart as vr, RerankStartEvent as vt, WebSocketChatTransport as w, logWarnings as wa, AssistantModelMessage as wi, TextStreamReasoningFilePart as wn, UITools as wr, GenerateTextOnEndCallback as wt, PrepareWebSocketChatTransportReconnectToStreamRequest as x, EmbeddingModelCallEndEvent as xa, GenerateObjectStepEndEvent as xi, TextStreamFilePart as xn, UIMessagePart as xr, GenerateTextAbortEvent as xt, CompletionRequestOptions as y, EmbedEndEvent as ya, GenerateObjectEndEvent as yi, ToolOrder as yn, UIDataTypes as yr, RerankingModelCallEndEvent as yt, PrepareSendMessagesRequest as z, RerankingModel as za, Instructions as zi, SteeringOutcome as zn, LanguageModelCallStartEvent as zr, Output as zt };
//# sourceMappingURL=parse-partial-json-40146110.d.ts.map