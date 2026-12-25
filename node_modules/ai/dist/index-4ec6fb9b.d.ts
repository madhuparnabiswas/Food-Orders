import { $a as ImageModelProviderMetadata, $i as LanguageModelCallOptions, An as TextStreamToolResultPart, At as GenerateTextOnStepStartCallback, Ba as LanguageModelResponseMetadata, Bi as Prompt, Bn as SteeringRun, Ca as LogWarningsFunction, Cn as TextStreamReasoningDeltaPart, Da as EmbeddingModelUsage, Dn as TextStreamToolApprovalResponsePart, Dt as GenerateTextOnStepEndCallback, Ea as Warning, Ei as DataContent$1, En as TextStreamToolApprovalRequestPart, Et as GenerateTextOnStartCallback, Fa as SpeechModelResponseMetadata, Gr as StepResult, Ha as LanguageModelRequestMetadata, Hr as OnLanguageModelCallStartCallback, Ht as StreamTextInclude, Ia as SpeechModel, Ja as Source, Jr as DynamicToolResult, Ka as FinishReason, Ki as RequestOptions, Kt as StreamTextOnErrorCallback, La as ProviderReference, Ln as Steering, Mn as StoppedBy, Na as TranscriptionModelResponseMetadata, Nn as StopCondition, Oa as ImageModelUsage, On as TextStreamToolCallPart, Ot as GenerateTextOnStepErrorCallback, Pa as TranscriptionModel, Qa as ImageModel, Qt as ToolsContextParameter, Si as GenerateObjectStepStartEvent, Sn as TextStreamPart, Tn as TextStreamTextDeltaPart, Ua as LanguageModelMiddleware, Ut as StreamTextOnAbortCallback, Va as ResponseMessage, Vr as OnLanguageModelCallEndCallback, Wa as CallWarning, Wn as InferCompleteOutput, Wr as OutputChunkTimingStats, Xr as TypedToolResult, Ya as ToolChoice, Yn as UIMessageStreamResponseInit, Yr as StaticToolResult, Yt as StreamTextTransform, Za as ImageModelMiddleware, Zn as UIMessageStreamOnStepEndCallback, _a as DownloadFunction, _n as PrepareStepFunction, _t as RerankEndEvent, aa as ExtractionModel, ai as ReasoningFileOutput, ba as EmbedStartEvent, bi as GenerateObjectStartEvent, bn as StreamTextResult, br as UIMessage, ca as DecideEndEvent, cn as ToolCallRepairFunction, da as DecisionModelCallStartEvent, dn as Experimental_ToolCallers, ea as ExtractEndEvent, en as ToolInputRefinement, eo as EmbeddingModelMiddleware, er as InferUIMessageChunk, fa as DecisionAnswer, gi as Callback, ha as DecisionState, hi as ActiveTools, hn as ToolApprovalConfiguration, ii as TypedToolCall, in as OnToolExecutionStartCallback, io as ProviderMetadata, ir as DataUIPart, jn as UIMessageStreamOptions, ka as LanguageModelUsage, kn as TextStreamToolErrorPart, kt as GenerateTextOnStepFinishCallback, la as DecideStartEvent, li as GeneratedFile, ln as NoSuchToolError, lr as InferUITools, ma as DecisionResult, mi as DeepPartial, ni as DynamicToolCall, no as EmbeddingModel, oa as ExtractionResult, oi as ReasoningOutput, ot as Telemetry, pa as DecisionModel, pi as TelemetryOptions, qa as LanguageModel, qi as TimeoutConfiguration, qn as AsyncIterableStream, qr as ContentPart, ri as StaticToolCall, rn as OnToolExecutionEndCallback, sr as InferUIMessageData, ta as ExtractStartEvent, to as Embedding, tr as UIMessageChunk, tt as ChatTransport, ua as DecisionModelCallEndEvent, ui as LanguageModelProviderOptionsInput, un as InvalidToolInputError, vt as RerankStartEvent, wn as TextStreamReasoningFilePart, wt as GenerateTextOnEndCallback, xi as GenerateObjectStepEndEvent, xn as TextStreamFilePart, ya as EmbedEndEvent, yi as GenerateObjectEndEvent, yn as ToolOrder, yr as UIDataTypes, za as RerankingModel, zi as Instructions, zt as Output } from "./parse-partial-json-40146110.js";
import { GatewayAsyncJobMetadata, GatewayBatchWebhookEvent, GatewayModelId, GatewayProviderMetadata, GatewayVideoWebhookEvent, GatewayWebhookError, GatewayWebhookEvent, GatewayWebhookVerificationError, VerifyGatewayWebhookOptions, createGateway, gateway, verifyGatewayWebhook } from "@ai-sdk/gateway";
import { Arrayable, Context, DataContent, DownloadError, Experimental_SandboxDirectoryEntry, Experimental_SandboxFileStat, Experimental_SandboxProcess, Experimental_SandboxSession, Experimental_SandboxSession as Experimental_SandboxSession$1, Experimental_ToolCallerTool, FetchFunction, FilePart, FlexibleSchema, FlexibleSchema as FlexibleSchema$1, IdGenerator, IdGenerator as IdGenerator$1, InferSchema, InferSchema as InferSchema$1, InferToolInput, InferToolOutput, InferToolSetContext, MaybePromiseLike, ModelMessage, ProviderOptions, Schema, TextPart, Tool, Tool as Tool$1, ToolApprovalRequest, ToolApprovalResponse, ToolExecuteFunction, ToolExecutionOptions, ToolResultOutput, ToolSet, ToolSet as ToolSet$1, UserModelMessage, asSchema, createIdGenerator, dynamicTool, experimental_toolCaller, generateId, jsonSchema, parseJsonEventStream, tool, zodSchema } from "@ai-sdk/provider-utils";
import { AISDKError, AISDKError as AISDKError$1, APICallError, EmbeddingModelV3, EmbeddingModelV4, EmbeddingModelV4CallOptions, EmptyResponseBodyError, Experimental_BatchV4, Experimental_BatchV4Error, Experimental_BatchV4ModelIds, Experimental_BatchV4StartResult, Experimental_BatchV4Status, Experimental_DecisionModelV4, Experimental_DecisionModelV4CallOptions, Experimental_DecisionModelV4Question, Experimental_DecisionModelV4Question as Experimental_DecisionQuestion, Experimental_DecisionRefusalError, Experimental_DecisionUnsupportedQuestionTypeError, Experimental_DecisionUnsupportedQuestionTypeError as Experimental_DecisionUnsupportedQuestionTypeError$1, Experimental_ExtractionModelV4, Experimental_ExtractionModelV4CallOptions, Experimental_ExtractionModelV4Field, Experimental_ExtractionModelV4Field as Experimental_ExtractionField, Experimental_ExtractionModelV4Source as Experimental_ExtractionSource, Experimental_ExtractionRefusalError, Experimental_ExtractionUnsupportedFieldTypeError, Experimental_RealtimeFactoryV4, Experimental_RealtimeFactoryV4GetTokenOptions, Experimental_RealtimeFactoryV4GetTokenResult, Experimental_RealtimeModelV4, Experimental_RealtimeModelV4ClientEvent, Experimental_RealtimeModelV4ServerConnection, Experimental_RealtimeModelV4ServerEvent, Experimental_RealtimeModelV4SessionConfig, Experimental_RealtimeModelV4SessionIntent, Experimental_RealtimeModelV4ToolDefinition, Experimental_RealtimeModelV4Usage, Experimental_SpeechModelV4StreamUsage, Experimental_SpeechTranslationModelV4, Experimental_SpeechTranslationModelV4Usage, Experimental_VideoModelV3, Experimental_VideoModelV4, Experimental_VideoModelV4FrameType, Experimental_VideoModelV4OperationStatusResult, Experimental_VideoModelV4OperationWebhook, FilesV4, FilesV4UploadFileCallOptions, ImageModelV2, ImageModelV3, ImageModelV4, ImageModelV4ProviderMetadata, InvalidPromptError, InvalidResponseDataError, JSONObject, JSONParseError, JSONParseError as JSONParseError$1, JSONValue, LanguageModelV2, LanguageModelV3, LanguageModelV4, LanguageModelV4CallOptions, LanguageModelV4Content, LanguageModelV4FunctionTool, LanguageModelV4Prompt, LanguageModelV4ProviderTool, LanguageModelV4ToolChoice, LoadAPIKeyError, LoadSettingError, ModelProviderOptionsInput, NoContentGeneratedError, NoSuchModelError, NoSuchModelError as NoSuchModelError$1, NoSuchProviderReferenceError, ProviderV2, ProviderV3, ProviderV4, RerankingModelV4, SharedV4AudioFormat, SharedV4Headers, SharedV4ProviderMetadata, SkillsV4, SkillsV4File, SkillsV4UploadSkillCallOptions, SkillsV4UploadSkillResult, SpeechModelV4, TooManyEmbeddingValuesForCallError, TranscriptionModelV4, TranscriptionModelV4TimestampGranularity, TypeValidationError, TypeValidationError as TypeValidationError$1, UnsupportedFunctionalityError } from "@ai-sdk/provider";
import { ServerResponse } from "node:http";
import { ServerResponse as ServerResponse$1 } from "http";
type ImageModelResponseMetadata = {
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
declare const aiSdkGlobalsKey: unique symbol;
declare global {
  interface AISDKGlobalTypes {
    [aiSdkGlobalsKey]: {
      provider: ProviderV4 | ProviderV3 | ProviderV2;
      logWarnings: LogWarningsFunction;
      telemetry: Telemetry;
    };
  }
  /**
   * The default provider to use for the AI SDK.
   * String model ids are resolved to the default provider and model id.
   *
   * If not set, the default provider is the Vercel AI gateway provider.
   * An explicitly configured provider must support decision models to use experimental_decide.
   * An explicitly configured provider must support extraction models to use experimental_extract.
   *
   * @see https://ai-sdk.dev/docs/ai-sdk-core/provider-management#global-provider-configuration
   */
  var AI_SDK_DEFAULT_PROVIDER: AISDKGlobalTypes[keyof AISDKGlobalTypes]['provider'] | undefined;
  /**
   * The warning logger to use for the AI SDK.
   *
   * If not set, warnings use process.emitWarning when available, otherwise
   * console.warn. Deprecations are emitted once per code by the default logger.
   *
   * If set to false, no warnings are logged.
   */
  var AI_SDK_LOG_WARNINGS: AISDKGlobalTypes[keyof AISDKGlobalTypes]['logWarnings'] | undefined | false;
  /**
   * Globally registered telemetry integrations for the AI SDK.
   *
   * Integrations registered here receive lifecycle events (onStart, onStepStart,
   * etc.) from every `generateText`, `streamText`, and similar call.
   *
   * Prefer using `registerTelemetry()` from `'ai'` instead of
   * assigning this directly.
   */
  var AI_SDK_TELEMETRY_INTEGRATIONS: Array<AISDKGlobalTypes[keyof AISDKGlobalTypes]['telemetry']> | undefined;
}
declare function prepareTools<TOOLS extends ToolSet$1>({ tools, toolOrder, toolsContext, experimental_sandbox: sandbox }: {
  tools: TOOLS | undefined;
  toolOrder?: ToolOrder<TOOLS>;
  toolsContext?: InferToolSetContext<TOOLS>;
  experimental_sandbox?: Experimental_SandboxSession$1;
}): Promise<Array<LanguageModelV4FunctionTool | LanguageModelV4ProviderTool> | undefined>;
/**
 * Speech translation model that is used by the AI SDK.
 *
 * Experimental: part of the experimental speech translation modality and may
 * change in patch releases.
 */
type SpeechTranslationModel = string | Experimental_SpeechTranslationModelV4;
/**
 * A video model can be a string (model ID) or a video model object.
 */
type VideoModel = string | Experimental_VideoModelV4 | Experimental_VideoModelV3;
type VideoModelProviderMetadata = SharedV4ProviderMetadata;
type LanguageModelStreamPart<TOOLS extends ToolSet$1 = ToolSet$1> = Exclude<TextStreamPart<TOOLS>, {
  type: 'finish' | 'stream-start' | 'tool-output-denied' | 'start-step' | 'reset-step' | 'finish-step' | 'steering-message' | 'start' | 'abort';
}> | TextStreamTextDeltaPart | TextStreamReasoningDeltaPart | TextStreamFilePart | TextStreamReasoningFilePart | TextStreamToolApprovalRequestPart<TOOLS> | TextStreamToolApprovalResponsePart<TOOLS> | TextStreamToolCallPart<TOOLS> | TextStreamToolResultPart<TOOLS> | TextStreamToolErrorPart<TOOLS> | {
  type: 'model-call-end';
  finishReason: FinishReason;
  rawFinishReason: string | undefined;
  usage: LanguageModelUsage;
  providerMetadata?: ProviderMetadata;
  performance: {
    responseTimeMs: number;
    effectiveOutputTokensPerSecond: number;
    outputTokensPerSecond: number | undefined;
    inputTokensPerSecond: number | undefined;
    effectiveTotalTokensPerSecond: number;
    timeToFirstOutputMs: number | undefined;
    timeBetweenOutputChunksMs?: OutputChunkTimingStats;
  };
} | {
  type: 'model-call-start';
  warnings: Array<CallWarning>;
} | {
  type: 'model-call-response-metadata';
  /**
   * ID for the generated response, if the provider sends one.
   */
  id?: string;
  /**
   * Timestamp for the start of the generated response, if the provider sends one.
   */
  timestamp?: Date;
  /**
   * The ID of the response model that was used to generate the response, if the provider sends one.
   */
  modelId?: string;
};
/**
 * Streams a single language model call after standardizing the prompt and tools.
 *
 * The returned stream emits model call parts together with request and response
 * metadata when available.
 *
 * @param model - The language model to use.
 * @param tools - Tools that are accessible to and can be called by the model. The model needs to support calling tools.
 * @param output - Output configuration that controls the response format requested from the model.
 * @param toolChoice - The tool choice strategy for the model call.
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
 * @param reasoning - Reasoning configuration for the model call.
 *
 * @param download - A function that downloads URLs as part of prompt conversion and generated file URLs.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP headers to be sent with the request.
 * @param includeRawChunks - Whether to include raw provider stream chunks in the model stream.
 * @param providerOptions - Additional provider-specific options.
 * @param repairToolCall - A function that can repair invalid tool calls before they are emitted.
 * @param refineToolInput - Optional mapping of tool names to functions that refine parsed tool inputs before they are emitted, used for telemetry, or executed.
 * @param onStart - A callback that receives the fully converted prompt before the model call starts.
 *
 * @returns A stream of model call parts together with request and response metadata when available.
 */
declare function streamLanguageModelCall<TOOLS extends ToolSet$1, OUTPUT extends Output = Output>({ model, tools, toolOrder, output, toolChoice, prompt, system, instructions, messages, allowSystemInMessages, download, abortSignal, headers, includeRawChunks, providerOptions, repairToolCall, refineToolInput, executeLanguageModelCallInTelemetryContext, callId, toolsContext, experimental_sandbox: sandbox, _internal: { preparedTools, generateId, generateCallId, now }, onStart, onLanguageModelCallStart, onLanguageModelCallEnd, ...callSettings }: {
  model: LanguageModel;
  tools?: TOOLS;
  toolOrder?: ToolOrder<TOOLS>;
  output?: OUTPUT;
  toolChoice?: ToolChoice<TOOLS>;
  download?: DownloadFunction;
  abortSignal?: AbortSignal;
  headers?: Record<string, string | undefined>;
  includeRawChunks?: boolean;
  providerOptions?: ProviderOptions;
  repairToolCall?: ToolCallRepairFunction<TOOLS> | undefined;
  refineToolInput?: ToolInputRefinement<TOOLS> | undefined;
  executeLanguageModelCallInTelemetryContext?: Telemetry['executeLanguageModelCall'];
  callId?: string;
  /**
   * Tool context used to resolve per-call tool metadata such as function
   * descriptions before sending tools to the model.
   */
  toolsContext?: InferToolSetContext<TOOLS>;
  /**
   * Sandbox session passed through for resolving tool descriptions that depend on it.
   */
  experimental_sandbox?: Experimental_SandboxSession$1;
  _internal?: {
    preparedTools?: Awaited<ReturnType<typeof prepareTools>>;
    generateId?: IdGenerator$1;
    generateCallId?: IdGenerator$1;
    now?: () => number;
  };
  onLanguageModelCallStart?: Arrayable<OnLanguageModelCallStartCallback>;
  onLanguageModelCallEnd?: Arrayable<OnLanguageModelCallEndCallback<TOOLS>>;
  onStart?: (args: {
    promptMessages: LanguageModelV4Prompt;
    promptWarnings: Array<CallWarning>;
  }) => Promise<void> | void;
} & Prompt & LanguageModelCallOptions): Promise<{
  stream: AsyncIterableStream<LanguageModelStreamPart<TOOLS>>;
  request?: {
    /** Sanitized HTTP origin, when the provider reports an endpoint. */
    url?: string;
    /**
     * Request HTTP body that was sent to the provider API.
     */
    body?: unknown;
  };
  response?: {
    /**
     * Response headers.
     */
    headers?: SharedV4Headers;
  };
}>;
/**
 * The result of a `generateText` call.
 * It contains the generated text, the tool calls that were made during the generation, and the results of the tool calls.
 */
interface GenerateTextResult<TOOLS extends ToolSet$1, RUNTIME_CONTEXT extends Context, OUTPUT extends Output> {
  /**
   * The content that was generated in all steps.
   */
  readonly content: Array<ContentPart<TOOLS>>;
  /**
   * The concatenation of all text parts generated in the final step.
   * It is an empty string if the final step contains no text parts.
   * Inspect `finalStep.content` to distinguish that case.
   */
  readonly text: string;
  /**
   * The full reasoning that the model has generated in the last step.
   *
   * @deprecated Use `finalStep.reasoning` instead.
   */
  readonly reasoning: Array<ReasoningOutput | ReasoningFileOutput>;
  /**
   * The reasoning text that the model has generated in the last step. Can be undefined if the model
   * has only generated text.
   *
   * @deprecated Use `finalStep.reasoningText` instead.
   */
  readonly reasoningText: string | undefined;
  /**
   * The files that were generated in all steps.
   * Empty array if no files were generated.
   */
  readonly files: Array<GeneratedFile>;
  /**
   * Sources that have been used as references in all steps.
   */
  readonly sources: Array<Source>;
  /**
   * The tool calls that were made in all steps.
   */
  readonly toolCalls: Array<TypedToolCall<TOOLS>>;
  /**
   * The static tool calls that were made in all steps.
   */
  readonly staticToolCalls: Array<StaticToolCall<TOOLS>>;
  /**
   * The dynamic tool calls that were made in all steps.
   */
  readonly dynamicToolCalls: Array<DynamicToolCall>;
  /**
   * The results of the tool calls from all steps.
   */
  readonly toolResults: Array<TypedToolResult<TOOLS>>;
  /**
   * The static tool results that were made in all steps.
   */
  readonly staticToolResults: Array<StaticToolResult<TOOLS>>;
  /**
   * The dynamic tool results that were made in all steps.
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
   * Why the generation stopped its tool loop. Unlike `finishReason`, which
   * describes the last model call, it tells whether the model, a stop
   * condition, a tool without an `execute` function, or a tool approval ended
   * the loop. `generateText` and `ToolLoopAgent` always set it.
   */
  readonly stoppedBy?: StoppedBy;
  /**
   * The total token usage of all steps.
   * When there are multiple steps, the usage is the sum of all step usages.
   */
  readonly usage: LanguageModelUsage;
  /**
   * The total token usage of all steps.
   * When there are multiple steps, the usage is the sum of all step usages.
   *
   * @deprecated Use `usage` instead.
   */
  readonly totalUsage: LanguageModelUsage;
  /**
   * Warnings from the model provider (e.g. unsupported settings) in all steps.
   */
  readonly warnings: CallWarning[] | undefined;
  /**
   * Additional request information from the last step.
   *
   * @deprecated Use `finalStep.request` instead.
   */
  readonly request: StepResult<TOOLS, RUNTIME_CONTEXT>['request'];
  /**
   * Additional response information from the last step.
   *
   * @deprecated Use `finalStep.response` instead.
   */
  readonly response: LanguageModelResponseMetadata;
  /**
   * The accumulated response messages of all steps that were generated during the call.
   */
  readonly responseMessages: Array<ResponseMessage>;
  /**
   * Additional provider-specific metadata from the final step. They are passed
   * through from the provider to the AI SDK and enable provider-specific
   * results that can be fully encapsulated in the provider.
   *
   * @deprecated Use `finalStep.providerMetadata` instead.
   */
  readonly providerMetadata: ProviderMetadata | undefined;
  /**
   * Details for all steps.
   * You can use this to get information about intermediate steps,
   * such as the tool calls or the response headers.
   */
  readonly steps: Array<StepResult<TOOLS, RUNTIME_CONTEXT>>;
  /**
   * The final step. This is a shortcut for `steps.at(-1)`.
   */
  readonly finalStep: StepResult<TOOLS, RUNTIME_CONTEXT>;
  /**
   * The generated output according to the `output` specification.
   *
   * @throws {NoOutputGeneratedError} When no output is available, for example
   * when the final step finishes with a `tool-calls` reason, or when it
   * contains no text and does not finish with a `stop` reason.
   */
  readonly output: InferCompleteOutput<OUTPUT>;
}
/**
 * Parameters for calling an agent.
 */
type AgentCallParameters<CALL_OPTIONS, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context> = ([CALL_OPTIONS] extends [never] ? {
  options?: never;
} : {
  options: CALL_OPTIONS;
}) & ({
  /**
   * A prompt. It can be either a text prompt or a list of messages.
   *
   * You can either use `prompt` or `messages` but not both.
   */
  prompt: string | Array<ModelMessage>;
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
  messages: Array<ModelMessage>;
  /**
   * A prompt. It can be either a text prompt or a list of messages.
   *
   * You can either use `prompt` or `messages` but not both.
   */
  prompt?: never;
}) & {
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Timeout in milliseconds. Can be specified as a number or as an object
   * with total, per-step, first-content, inter-content, and tool timeouts.
   * First-content and inter-content timeouts are only enforced by streaming
   * calls.
   */
  timeout?: TimeoutConfiguration<TOOLS>;
  /**
   * Callback that is called when the agent operation begins, before any LLM calls.
   */
  onStart?: GenerateTextOnStartCallback<TOOLS, RUNTIME_CONTEXT>;
  /**
   * Callback that is called when the agent operation begins, before any LLM calls.
   *
   * @deprecated Use `onStart` instead.
   */
  experimental_onStart?: GenerateTextOnStartCallback<TOOLS, RUNTIME_CONTEXT>;
  /**
   * Callback that is called when a step (LLM call) begins, before the provider is called.
   */
  onStepStart?: GenerateTextOnStepStartCallback<TOOLS, RUNTIME_CONTEXT>;
  /**
   * Callback that is called when a step (LLM call) begins, before the provider is called.
   *
   * @deprecated Use `onStepStart` instead.
   */
  experimental_onStepStart?: GenerateTextOnStepStartCallback<TOOLS, RUNTIME_CONTEXT>;
  /**
   * Callback that is called before each tool execution begins.
   */
  onToolExecutionStart?: OnToolExecutionStartCallback<TOOLS>;
  /**
   * Callback that is called before each tool execution begins.
   *
   * @deprecated Use `onToolExecutionStart` instead.
   */
  experimental_onToolCallStart?: OnToolExecutionStartCallback<TOOLS>;
  /**
   * Callback that is called after each tool execution completes.
   */
  onToolExecutionEnd?: OnToolExecutionEndCallback<TOOLS>;
  /**
   * Callback that is called after each tool execution completes.
   *
   * @deprecated Use `onToolExecutionEnd` instead.
   */
  experimental_onToolCallFinish?: OnToolExecutionEndCallback<TOOLS>;
  /**
   * Callback that is called when each step (LLM call) ends, including intermediate steps.
   */
  onStepEnd?: GenerateTextOnStepEndCallback<TOOLS, RUNTIME_CONTEXT>;
  /**
   * Callback that is called when each step (LLM call) ends, including intermediate steps.
   *
   * @deprecated Use `onStepEnd` instead.
   */
  onStepFinish?: GenerateTextOnStepFinishCallback<TOOLS, RUNTIME_CONTEXT>;
  /**
   * Callback that is called when all steps are finished and the response is complete.
   */
  onEnd?: GenerateTextOnEndCallback<TOOLS, RUNTIME_CONTEXT>;
  /**
   * Callback that is called when all steps are finished and the response is complete.
   *
   * @deprecated Use `onEnd` instead.
   */
  onFinish?: GenerateTextOnEndCallback<TOOLS, RUNTIME_CONTEXT>;
  /**
   * The sandbox environment that is passed through to tool execution.
   */
  experimental_sandbox?: Experimental_SandboxSession$1;
};
/**
 * Parameters for streaming an output from an agent.
 */
type AgentStreamParameters<CALL_OPTIONS, TOOLS extends ToolSet$1, RUNTIME_CONTEXT extends Context = Context> = AgentCallParameters<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT> & {
  /**
   * Optional stream transformations.
   * They are applied in the order they are provided.
   * The stream transformations must maintain the stream structure for streamText to work correctly.
   */
  experimental_transform?: Arrayable<StreamTextTransform<TOOLS>>;
};
/**
 * An Agent receives a prompt (text or messages) and generates or streams an output
 * that consists of steps, tool calls, data parts, etc.
 *
 * You can implement your own Agent by implementing the `Agent` interface,
 * or use the `ToolLoopAgent` class.
 */
interface Agent<CALL_OPTIONS = never, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = never> {
  /**
   * The specification version of the agent interface. This will enable
   * us to evolve the agent interface and retain backwards compatibility.
   */
  readonly version: 'agent-v1';
  /**
   * The id of the agent.
   */
  readonly id: string | undefined;
  /**
   * The tools that the agent can use.
   */
  readonly tools: TOOLS;
  /**
   * Generates an output from the agent (non-streaming).
   */
  generate(options: AgentCallParameters<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT>): PromiseLike<GenerateTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
  /**
   * Streams an output from the agent (streaming).
   */
  stream(options: AgentStreamParameters<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT>): PromiseLike<StreamTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
}
type GenerateTextInclude = {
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
   * Whether to retain the response body in step results.
   *
   * @default false
   */
  responseBody?: boolean;
};
/**
 * Generate a text and call tools for a given prompt using a language model.
 *
 * This function does not stream the output. If you want to stream the output, use `streamText` instead.
 *
 * @param model - The language model to use.
 *
 * @param tools - Tools that are accessible to and can be called by the model. The model needs to support calling tools.
 * @param toolChoice - The tool choice strategy. Default: 'auto'.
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
 * @param maxRetries - Maximum number of retries. Set to 0 to disable retries. Default: 2.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param timeout - An optional timeout in milliseconds. The call will be aborted if it takes longer than the specified timeout.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 *
 * @param experimental_sandbox - The sandbox environment that is passed through to tool execution.
 * @param experimental_steering - A steering object that adds user messages to the generation at the next step boundary.
 * @param runtimeContext - User-defined runtime context that flows through the entire generation lifecycle.
 * @param experimental_refineToolInput - Optional mapping of tool names to functions that refine parsed tool inputs before tools are executed and before outputs, callbacks, and telemetry are recorded.
 * @param onStart - Callback invoked when generation begins, before any LLM calls.
 * @param experimental_onStart - Deprecated alias for `onStart`.
 * @param onStepStart - Callback invoked when each step begins, before the provider is called.
 * @param experimental_onStepStart - Deprecated alias for `onStepStart`.
 * Receives step number, messages (in ModelMessage format), tools, and runtimeContext.
 * @param onLanguageModelCallStart - Callback invoked immediately before each provider model call begins.
 * @param experimental_onLanguageModelCallStart - Deprecated alias for `onLanguageModelCallStart`.
 * @param onLanguageModelCallEnd - Callback invoked after each provider model call response is normalized and parsed.
 * @param experimental_onLanguageModelCallEnd - Deprecated alias for `onLanguageModelCallEnd`.
 * @param onToolExecutionStart - Callback invoked before each tool execution begins.
 * Receives tool name, call ID, input, and context.
 * @param experimental_onToolCallStart - Deprecated alias for `onToolExecutionStart`.
 * @param onToolExecutionEnd - Callback invoked after each tool execution completes.
 * Uses a discriminated union: check `success` to determine if `output` or `error` is present.
 * @param experimental_onToolCallFinish - Deprecated alias for `onToolExecutionEnd`.
 * @param onStepFinish - Callback that is called when each step (LLM call) is finished, including intermediate steps.
 * @param onStepError - Callback that is called when a step that started fails before it produces a step result, i.e. when the provider call throws or rejects, or when the call is aborted or times out.
 * @param onWarning - Callback that receives the warnings of the call instead of the global warning logger.
 * @param onEnd - Callback that is called when all steps are finished and the response is complete.
 * @param onFinish - Deprecated alias for `onEnd`.
 *
 * @returns
 * A result object that contains the generated text, the results of the tool calls, and additional information.
 */
declare function generateText<TOOLS extends ToolSet$1, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output<string, string>, MODEL extends LanguageModel = LanguageModel, const OPTIONS extends LanguageModelProviderOptionsInput<MODEL, OPTIONS> = LanguageModelProviderOptionsInput<MODEL, never>>(options: GenerateTextOptions<TOOLS, RUNTIME_CONTEXT, OUTPUT, MODEL, OPTIONS>): Promise<GenerateTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
type GenerateTextOptions<TOOLS extends ToolSet$1, RUNTIME_CONTEXT extends Context, OUTPUT extends Output, MODEL extends LanguageModel = LanguageModel, OPTIONS = ProviderOptions> = Parameters<typeof generateTextInternal<TOOLS, RUNTIME_CONTEXT, OUTPUT, MODEL, OPTIONS>>[0];
declare function generateTextInternal<TOOLS extends ToolSet$1, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = Output<string, string>, MODEL extends LanguageModel = LanguageModel, OPTIONS = unknown>({ model: modelArg, tools, toolChoice, instructions, system, prompt, messages, allowSystemInMessages, maxRetries: maxRetriesArg, abortSignal, timeout, headers, stopWhen, experimental_sandbox: sandbox, output, toolApproval, experimental_toolCallers, experimental_toolApprovalSecret, experimental_telemetry, telemetry, providerOptions: providerOptionsInput, activeTools, toolOrder, toolCallConcurrency, prepareStep, experimental_repairToolCall, repairToolCall, experimental_refineToolInput: refineToolInput, experimental_download: download, runtimeContext, toolsContext, experimental_include, include, _internal: { generateId, generateCallId, now }, onStart, experimental_onStart, onStepStart, experimental_onStepStart, onLanguageModelCallStart, experimental_onLanguageModelCallStart, onLanguageModelCallEnd, experimental_onLanguageModelCallEnd, onToolExecutionStart, onToolExecutionEnd, experimental_onToolCallStart, experimental_onToolCallFinish, onStepEnd, onStepError, onStepFinish, onWarning, onFinish, onEnd, ...settings }: LanguageModelCallOptions & RequestOptions<TOOLS> & Prompt & ToolsContextParameter<TOOLS> & {
  /**
   * The language model to use.
   */
  model: MODEL;
  /**
   * The tool choice strategy. Default: 'auto'.
   */
  toolChoice?: ToolChoice<NoInfer<TOOLS>>;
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
  experimental_sandbox?: Experimental_SandboxSession$1;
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
   * Custom download function to use for URLs in the prompt and for
   * generated file URLs returned by the model.
   *
   * By default, prompt files are downloaded if the model does not support
   * the URL for the given media type. Generated file URLs are always
   * downloaded; returning `null` for them is an error.
   */
  experimental_download?: DownloadFunction | undefined;
  /**
   * Optional function that you can use to provide different settings for a step.
   */
  prepareStep?: PrepareStepFunction<NoInfer<TOOLS>, RUNTIME_CONTEXT>;
  /**
   * A function that attempts to repair a tool call that failed to parse.
   */
  repairToolCall?: ToolCallRepairFunction<NoInfer<TOOLS>>;
  /**
   * A function that attempts to repair a tool call that failed to parse.
   *
   * @deprecated Use `repairToolCall` instead.
   */
  experimental_repairToolCall?: ToolCallRepairFunction<NoInfer<TOOLS>>;
  /**
   * Optional mapping of tool names to functions that refine parsed tool inputs.
   *
   * The refined input must have the same type shape as the tool input. Refined
   * inputs are used for tool execution, outputs, callbacks, and telemetry.
   */
  experimental_refineToolInput?: ToolInputRefinement<NoInfer<TOOLS>>;
  /**
   * Callback that is called when the generateText operation begins,
   * before any LLM calls are made.
   */
  onStart?: GenerateTextOnStartCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that is called when the generateText operation begins,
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
   * Callback that is called when all steps are finished and the response is complete.
   */
  onEnd?: GenerateTextOnEndCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when all steps are finished and the response is complete.
   *
   * @deprecated Use `onEnd` instead.
   */
  onFinish?: GenerateTextOnEndCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Settings for controlling what data is included in step results.
   * Disabling inclusion can help reduce memory usage when processing
   * large payloads like images.
   *
   * By default, request bodies, request messages, and response bodies are
   * excluded.
   */
  include?: GenerateTextInclude;
  /**
   * Settings for controlling what data is included in step results.
   *
   * @deprecated Use `include` instead.
   */
  experimental_include?: GenerateTextInclude;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    generateId?: IdGenerator$1;
    generateCallId?: IdGenerator$1;
    now?: () => number;
  };
}, steeringRun: SteeringRun | undefined): Promise<GenerateTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
/**
 * Configuration options for an agent.
 */
type ToolLoopAgentSettings<CALL_OPTIONS = never, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = never, MODEL extends LanguageModel = LanguageModel, OPTIONS = ProviderOptions> = LanguageModelCallOptions & Omit<RequestOptions<TOOLS>, 'abortSignal'> & ToolsContextParameter<TOOLS> & {
  /**
   * The id of the agent.
   */
  id?: string;
  /**
   * The instructions for the agent.
   *
   * It can be a string, or, if you need to pass additional provider options (e.g. for caching), a `SystemModelMessage`.
   */
  instructions?: Instructions;
  /**
   * Whether system messages are allowed in the `prompt` or `messages` fields.
   *
   * When disabled, system messages must be provided through the `instructions`
   * option.
   *
   * @default false
   */
  allowSystemInMessages?: boolean;
  /**
   * The language model to use.
   */
  model: MODEL;
  /**
   * The tool choice strategy. Default: 'auto'.
   */
  toolChoice?: ToolChoice<NoInfer<TOOLS>>;
  /**
   * Condition for stopping the generation when there are tool results in the last step.
   * When the condition is an array, any of the conditions can be met to stop the generation.
   *
   * @default isStepCount(20)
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
   * Optional specification for generating structured outputs.
   */
  output?: OUTPUT;
  /**
   * Runtime context. Treat runtime context as immutable.
   * If you need to mutate runtime context, update it in `prepareStep`.
   */
  runtimeContext?: RUNTIME_CONTEXT;
  /**
   * Optional tool approval configuration.
   *
   * This configuration takes precedence over tool-defined approval settings.
   */
  toolApproval?: ToolApprovalConfiguration<NoInfer<TOOLS>, RUNTIME_CONTEXT>;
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
   */
  prepareStep?: PrepareStepFunction<NoInfer<TOOLS>, RUNTIME_CONTEXT>;
  /**
   * A function that attempts to repair a tool call that failed to parse.
   */
  repairToolCall?: ToolCallRepairFunction<NoInfer<TOOLS>>;
  /**
   * A function that attempts to repair a tool call that failed to parse.
   *
   * @deprecated Use `repairToolCall` instead.
   */
  experimental_repairToolCall?: ToolCallRepairFunction<NoInfer<TOOLS>>;
  /**
   * Optional mapping of tool names to functions that refine parsed tool inputs.
   *
   * The refined input must have the same type shape as the tool input. Refined
   * inputs are used for tool execution, outputs, callbacks, and telemetry.
   */
  experimental_refineToolInput?: ToolInputRefinement<NoInfer<TOOLS>>;
  /**
   * Callback that is called when the agent operation begins, before any LLM calls.
   */
  onStart?: GenerateTextOnStartCallback<NoInfer<TOOLS>, RUNTIME_CONTEXT, NoInfer<OUTPUT>>;
  /**
   * Callback that is called when the agent operation begins, before any LLM calls.
   *
   * @deprecated Use `onStart` instead.
   */
  experimental_onStart?: GenerateTextOnStartCallback<NoInfer<TOOLS>, RUNTIME_CONTEXT, NoInfer<OUTPUT>>;
  /**
   * Callback that is called when a step (LLM call) begins, before the provider is called.
   */
  onStepStart?: GenerateTextOnStepStartCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that is called when a step (LLM call) begins, before the provider is called.
   *
   * @deprecated Use `onStepStart` instead.
   */
  experimental_onStepStart?: GenerateTextOnStepStartCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that is called immediately before the provider model call begins.
   */
  onLanguageModelCallStart?: OnLanguageModelCallStartCallback;
  /**
   * Callback that is called after the model response has been normalized and parsed,
   * but before any client-side tool execution begins.
   */
  onLanguageModelCallEnd?: OnLanguageModelCallEndCallback<NoInfer<TOOLS>>;
  /**
   * Callback that is called before each tool execution begins.
   */
  onToolExecutionStart?: OnToolExecutionStartCallback<NoInfer<TOOLS>>;
  /**
   * Callback that is called after each tool execution completes.
   */
  onToolExecutionEnd?: OnToolExecutionEndCallback<NoInfer<TOOLS>>;
  /**
   * Callback that is called when each step (LLM call) ends, including intermediate steps.
   */
  onStepEnd?: GenerateTextOnStepEndCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when a step that started fails before it
   * produces a step result. `onStepEnd` is not called for such a step.
   *
   * Unlike `onStepStart` and `onStepEnd`, it can only be set here and not
   * per call, because the per-call callbacks are shared with other `Agent`
   * implementations that do not report step errors.
   */
  onStepError?: GenerateTextOnStepErrorCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>, NoInfer<OUTPUT>>;
  /**
   * Callback that receives the warnings of the agent calls, e.g. unsupported
   * settings, deprecated prompt parts, or reaching the default step limit.
   * When it is set, the warnings are not sent to the global warning logger
   * (`AI_SDK_LOG_WARNINGS`).
   *
   * Like `onStepError`, it can only be set here and not per call.
   */
  onWarning?: LogWarningsFunction;
  /**
   * Callback that is called when an error occurs. For `stream()` it receives
   * the errors of the stream, for `generate()` it receives the error before
   * it is thrown. Aborts and timeouts are not reported.
   */
  onError?: StreamTextOnErrorCallback;
  /**
   * Callback that is called when `stream()` is aborted or times out.
   * `generate()` does not call it: an aborted or timed out `generate()` call
   * rejects, and its step ends with `onStepError`.
   */
  onAbort?: StreamTextOnAbortCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when each step (LLM call) ends, including intermediate steps.
   *
   * @deprecated Use `onStepEnd` instead.
   */
  onStepFinish?: GenerateTextOnStepFinishCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when all steps are finished and the response is complete.
   */
  onEnd?: GenerateTextOnEndCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when all steps are finished and the response is complete.
   *
   * @deprecated Use `onEnd` instead.
   */
  onFinish?: GenerateTextOnEndCallback<NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>;
  /**
   * Additional provider-specific options. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerOptions?: OPTIONS;
  /**
   * Custom download function to use for URLs.
   *
   * By default, files are downloaded if the model does not support the URL for the given media type.
   */
  experimental_download?: DownloadFunction | undefined;
  /**
   * Settings for controlling what data is included in step results.
   * Disabling inclusion can help reduce memory usage when processing
   * large payloads like images.
   *
   * By default, request and response bodies are included, and request
   * messages are excluded.
   */
  include?: GenerateTextInclude & StreamTextInclude;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    generateId?: IdGenerator$1;
    generateCallId?: IdGenerator$1;
  };
  /**
   * The schema for the call options.
   */
  callOptionsSchema?: FlexibleSchema$1<CALL_OPTIONS>;
  /**
   * Prepare the parameters for the generateText or streamText call.
   *
   * You can use this to have templates based on call options.
   *
   * The design requires you to pass call parameters as follows to
   * allow for the removal of parameters from the original settings
   * by setting them to `undefined`:
   *
   * ```
   *   prepareCall: ({ options, ...rest }) => ({
   *     ...rest,
   *   }),
   * ```
   */
  prepareCall?: (options: Omit<AgentCallParameters<CALL_OPTIONS, NoInfer<TOOLS>, NoInfer<RUNTIME_CONTEXT>>, 'abortSignal' | 'timeout' | 'onStart' | 'experimental_onStart' | 'onStepStart' | 'experimental_onStepStart' | 'onToolExecutionStart' | 'onToolExecutionEnd' | 'onStepEnd' | 'onStepFinish' | 'onEnd' | 'onFinish'> & Pick<ToolLoopAgentSettings<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, NoInfer<OUTPUT>>, 'model' | 'tools' | 'toolChoice' | 'maxRetries' | 'maxOutputTokens' | 'temperature' | 'topP' | 'topK' | 'presencePenalty' | 'frequencyPenalty' | 'stopSequences' | 'seed' | 'reasoning' | 'headers' | 'instructions' | 'allowSystemInMessages' | 'stopWhen' | 'telemetry' | 'experimental_telemetry' | 'activeTools' | 'toolOrder' | 'toolCallConcurrency' | 'toolApproval' | 'experimental_toolCallers' | 'experimental_toolApprovalSecret' | 'prepareStep' | 'repairToolCall' | 'experimental_repairToolCall' | 'providerOptions' | 'experimental_download' | 'experimental_refineToolInput' | 'include' | 'runtimeContext' | '_internal'> & {
    toolsContext: InferToolSetContext<TOOLS>;
  }) => MaybePromiseLike<Pick<ToolLoopAgentSettings<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, NoInfer<OUTPUT>>, 'model' | 'tools' | 'toolChoice' | 'maxRetries' | 'maxOutputTokens' | 'temperature' | 'topP' | 'topK' | 'presencePenalty' | 'frequencyPenalty' | 'stopSequences' | 'seed' | 'reasoning' | 'headers' | 'instructions' | 'allowSystemInMessages' | 'stopWhen' | 'telemetry' | 'experimental_telemetry' | 'activeTools' | 'toolOrder' | 'toolCallConcurrency' | 'toolApproval' | 'experimental_toolCallers' | 'experimental_toolApprovalSecret' | 'prepareStep' | 'repairToolCall' | 'experimental_repairToolCall' | 'providerOptions' | 'experimental_download' | 'experimental_refineToolInput' | 'include' | 'runtimeContext' | '_internal'> & Omit<Prompt, 'system'> & {
    toolsContext: InferToolSetContext<TOOLS>;
  }>;
};
/**
 * Call parameters that only `ToolLoopAgent` supports.
 */
interface ToolLoopAgentCallExtensions {
  /**
   * A steering object created with `experimental_createSteering()`.
   * Messages sent with it are added to the run at the next step boundary.
   */
  experimental_steering?: Steering;
}
declare class ToolLoopAgent<CALL_OPTIONS = never, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = never> implements Agent<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT> {
  readonly version = "agent-v1";
  private readonly _settings;
  constructor(settings: ToolLoopAgentSettings<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT>);
  /**
   * The settings that the agent was created with. Read-only.
   */
  get settings(): Readonly<ToolLoopAgentSettings<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
  /**
   * The id of the agent.
   */
  get id(): string | undefined;
  /**
   * The tools that the agent can use.
   */
  get tools(): TOOLS;
  private prepareCall;
  /**
   * Tags outgoing requests so usage can be attributed to ToolLoopAgent. Chains
   * with the `ai/<version>` and `ai-sdk/<provider>/<version>` suffixes added
   * downstream by generateText/streamText and the provider.
   */
  private agentHeaders;
  /**
   * Generates an output from the agent (non-streaming).
   */
  generate({ abortSignal, timeout, experimental_sandbox: sandbox, experimental_steering: steering, onStart, experimental_onStart, onStepStart, experimental_onStepStart, onToolExecutionStart, onToolExecutionEnd, onStepEnd, onStepFinish, onFinish, onEnd, ...options }: AgentCallParameters<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT> & ToolLoopAgentCallExtensions): Promise<GenerateTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
  /**
   * Streams an output from the agent (streaming).
   */
  stream({ abortSignal, timeout, experimental_sandbox: sandbox, experimental_steering: steering, experimental_transform, onStart, experimental_onStart, onStepStart, experimental_onStepStart, onToolExecutionStart, onToolExecutionEnd, onStepEnd, onStepFinish, onFinish, onEnd, ...options }: AgentStreamParameters<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT> & ToolLoopAgentCallExtensions): Promise<StreamTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>>;
}
/**
 * A tool loop agent is an agent that runs tools in a loop. In each step,
 * it calls the LLM, and if there are tool calls, it executes the tools
 * and calls the LLM again in a new step with the tool results.
 *
 * The loop continues until:
 * - A finish reasoning other than tool-calls is returned, or
 * - A tool that is invoked does not have an execute function, or
 * - A tool call needs approval via `toolApproval` or tool-level `needsApproval`, or
 * - A stop condition is met (default stop condition is isStepCount(20))
 */
interface ModelAwareToolLoopAgent<CALL_OPTIONS = never, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = never> extends ToolLoopAgent<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT> {}
declare const ModelAwareToolLoopAgent: {
  new <CALL_OPTIONS = never, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = never, MODEL extends LanguageModel = LanguageModel, const OPTIONS extends LanguageModelProviderOptionsInput<MODEL, OPTIONS> = LanguageModelProviderOptionsInput<MODEL, never>>(settings: ToolLoopAgentSettings<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT, MODEL, OPTIONS>): ModelAwareToolLoopAgent<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT>;
};
/**
 * Infer the type of the tools of an agent.
 */
type InferAgentTools<AGENT> = AGENT extends Agent<any, infer TOOLS, any> ? TOOLS : never;
/**
 * Infer the UI message type of an agent.
 */
type InferAgentUIMessage<AGENT, MESSAGE_METADATA = unknown> = UIMessage<MESSAGE_METADATA, never, InferUITools<InferAgentTools<AGENT>>>;
/**
 * Converts an array of UI messages from useChat into an array of ModelMessages that can be used
 * with the AI functions (e.g. `streamText`, `generateText`).
 *
 * @param messages - The UI messages to convert.
 * @param options.tools - The tools to use.
 * @param options.ignoreIncompleteToolCalls - Whether to ignore incomplete tool calls. Default is `false`.
 * @param options.convertDataPart - Optional function to convert data parts to text or file model message parts. Returns `undefined` if the part should be ignored.
 *
 * @returns An array of ModelMessages.
 */
declare function convertToModelMessages<UI_MESSAGE extends UIMessage>(messages: Array<Omit<UI_MESSAGE, 'id'>>, options?: {
  tools?: ToolSet$1;
  ignoreIncompleteToolCalls?: boolean;
  convertDataPart?: (part: DataUIPart<InferUIMessageData<UI_MESSAGE>>) => TextPart | FilePart | undefined;
}): Promise<ModelMessage[]>;
/**
 * A TransformStream that converts JSON objects to Server-Sent Events (SSE) format.
 * Each object is serialized to JSON and wrapped in `data: ...\n\n` format.
 * When the stream ends, a `data: [DONE]\n\n` message is sent.
 */
declare class JsonToSseTransformStream extends TransformStream<unknown, string> {
  constructor();
}
/**
 * UI stream options with separate generation and UI message step callbacks.
 */
type AgentUIMessageStreamOptions<TOOLS extends ToolSet$1, UI_MESSAGE extends UIMessage> = Omit<UIMessageStreamOptions<UI_MESSAGE>, 'onStepEnd' | 'onStepFinish'> & {
  onStepEnd?: GenerateTextOnStepEndCallback<TOOLS>;
  /** @deprecated Use `onStepEnd` instead. */
  onStepFinish?: GenerateTextOnStepFinishCallback<TOOLS>;
  /**
   * Called after each step is converted to UI message parts.
   * Receives the accumulated UI message for inspection or persistence.
   */
  onUIMessageStepEnd?: UIMessageStreamOnStepEndCallback<UI_MESSAGE>;
};
/**
 * Runs the agent and stream the output as a UI message stream.
 *
 * @param agent - The agent to run.
 * @param uiMessages - The input UI messages.
 * @param convertDataPart - Optional function to convert custom data parts to text or file model message parts.
 * @param abortSignal - The abort signal. Optional.
 * @param timeout - Timeout in milliseconds. Optional.
 * @param experimental_sandbox - The sandbox environment that is passed through to tool execution. Optional.
 * @param experimental_steering - A steering object that adds user messages to the run at the next step boundary. Only supported by `ToolLoopAgent`. Optional.
 * @param options - The options for the agent.
 * @param experimental_transform - The stream transformations. Optional.
 * @param onStepEnd - Callback that is called when each step ends. Optional.
 * @param onStepFinish - Deprecated alias for `onStepEnd`. Optional.
 * @param onUIMessageStepEnd - Callback with the accumulated UI message after each step. Optional.
 *
 * @returns The UI message stream.
 */
declare function createAgentUIStream<CALL_OPTIONS = never, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = never, MESSAGE_METADATA = unknown, UI_MESSAGE extends UIMessage<MESSAGE_METADATA, UIDataTypes, InferUITools<TOOLS>> = UIMessage<MESSAGE_METADATA, UIDataTypes, InferUITools<TOOLS>>>({ agent, uiMessages, convertDataPart, options, abortSignal, timeout, experimental_sandbox: sandbox, experimental_steering: steering, experimental_transform, onStepEnd, onStepFinish, onUIMessageStepEnd, ...uiMessageStreamOptions }: {
  agent: Agent<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT>;
  uiMessages: unknown[];
  /**
   * Converts custom UI data parts to text or file model message parts.
   * Data parts are ignored when omitted or when the callback returns undefined.
   */
  convertDataPart?: NonNullable<Parameters<typeof convertToModelMessages<UI_MESSAGE>>[1]>['convertDataPart'];
  abortSignal?: AbortSignal;
  timeout?: TimeoutConfiguration<TOOLS>;
  experimental_sandbox?: Experimental_SandboxSession$1;
  experimental_steering?: Steering;
  options?: CALL_OPTIONS;
  experimental_transform?: Arrayable<StreamTextTransform<TOOLS>>;
} & AgentUIMessageStreamOptions<TOOLS, UI_MESSAGE>): Promise<AsyncIterableStream<InferUIMessageChunk<UI_MESSAGE>>>;
/**
 * Runs the agent and returns a response object with a UI message stream.
 *
 * @param agent - The agent to run.
 * @param uiMessages - The input UI messages.
 * @param convertDataPart - Optional function to convert custom data parts to text or file model message parts.
 * @param abortSignal - Abort signal. Optional.
 * @param timeout - Timeout in milliseconds. Optional.
 * @param experimental_sandbox - The sandbox environment that is passed through to tool execution. Optional.
 * @param experimental_steering - A steering object that adds user messages to the run at the next step boundary. Only supported by `ToolLoopAgent`. Optional.
 * @param options - The options for the agent. Optional.
 * @param experimental_transform - Stream transformations. Optional.
 * @param onStepEnd - Callback that is called when each step ends. Optional.
 * @param onStepFinish - Deprecated alias for `onStepEnd`. Optional.
 * @param onUIMessageStepEnd - Callback with the accumulated UI message after each step. Optional.
 * @param headers - Additional headers for the response. Optional.
 * @param status - The status code for the response. Optional.
 * @param statusText - The status text for the response. Optional.
 * @param keepAliveMs - Optional interval for sending SSE keep-alive comments.
 * @param consumeSseStream - Whether to consume the SSE stream. Optional.
 *
 * @returns The response object.
 */
declare function createAgentUIStreamResponse<CALL_OPTIONS = never, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = never, MESSAGE_METADATA = unknown, UI_MESSAGE extends UIMessage<MESSAGE_METADATA, UIDataTypes, InferUITools<TOOLS>> = UIMessage<MESSAGE_METADATA, UIDataTypes, InferUITools<TOOLS>>>({ headers, status, statusText, keepAliveMs, consumeSseStream, ...options }: {
  agent: Agent<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT>;
  uiMessages: unknown[];
  /**
   * Converts custom UI data parts to text or file model message parts.
   * Data parts are ignored when omitted or when the callback returns undefined.
   */
  convertDataPart?: NonNullable<Parameters<typeof convertToModelMessages<UI_MESSAGE>>[1]>['convertDataPart'];
  abortSignal?: AbortSignal;
  timeout?: TimeoutConfiguration<TOOLS>;
  experimental_sandbox?: Experimental_SandboxSession$1;
  experimental_steering?: Steering;
  options?: CALL_OPTIONS;
  experimental_transform?: Arrayable<StreamTextTransform<TOOLS>>;
} & UIMessageStreamResponseInit & AgentUIMessageStreamOptions<TOOLS, UI_MESSAGE>): Promise<Response>;
/**
 * Pipes the agent UI message stream to a Node.js ServerResponse object.
 *
 * @param response - The Node.js ServerResponse object to pipe to.
 * @param agent - The agent to run.
 * @param uiMessages - The input UI messages.
 * @param convertDataPart - Optional function to convert custom data parts to text or file model message parts.
 * @param abortSignal - Abort signal. Optional.
 * @param timeout - Timeout in milliseconds. Optional.
 * @param experimental_sandbox - The sandbox environment that is passed through to tool execution. Optional.
 * @param experimental_steering - A steering object that adds user messages to the run at the next step boundary. Only supported by `ToolLoopAgent`. Optional.
 * @param options - The options for the agent. Optional.
 * @param experimental_transform - Stream transformations. Optional.
 * @param onStepEnd - Callback that is called when each step ends. Optional.
 * @param onStepFinish - Deprecated alias for `onStepEnd`. Optional.
 * @param onUIMessageStepEnd - Callback with the accumulated UI message after each step. Optional.
 * @param headers - Additional headers for the response. Optional.
 * @param status - The status code for the response. Optional.
 * @param statusText - The status text for the response. Optional.
 * @param keepAliveMs - Optional interval for sending SSE keep-alive comments.
 * @param consumeSseStream - Whether to consume the SSE stream. Optional.
 */
declare function pipeAgentUIStreamToResponse<CALL_OPTIONS = never, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = never, MESSAGE_METADATA = unknown, UI_MESSAGE extends UIMessage<MESSAGE_METADATA, UIDataTypes, InferUITools<TOOLS>> = UIMessage<MESSAGE_METADATA, UIDataTypes, InferUITools<TOOLS>>>({ response, headers, status, statusText, keepAliveMs, consumeSseStream, ...options }: {
  response: ServerResponse;
  agent: Agent<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT>;
  uiMessages: unknown[];
  /**
   * Converts custom UI data parts to text or file model message parts.
   * Data parts are ignored when omitted or when the callback returns undefined.
   */
  convertDataPart?: NonNullable<Parameters<typeof convertToModelMessages<UI_MESSAGE>>[1]>['convertDataPart'];
  abortSignal?: AbortSignal;
  timeout?: TimeoutConfiguration<TOOLS>;
  experimental_sandbox?: Experimental_SandboxSession$1;
  experimental_steering?: Steering;
  options?: CALL_OPTIONS;
  experimental_transform?: Arrayable<StreamTextTransform<TOOLS>>;
} & UIMessageStreamResponseInit & AgentUIMessageStreamOptions<TOOLS, UI_MESSAGE>): Promise<void>;
type ActiveToolSubset<TOOLS extends ToolSet$1 | undefined, ACTIVE_TOOL_NAMES extends ActiveTools<NonNullable<TOOLS>>> = TOOLS extends undefined ? undefined : [ACTIVE_TOOL_NAMES] extends [NonNullable<ActiveTools<NonNullable<TOOLS>>>] ? Pick<NonNullable<TOOLS>, ACTIVE_TOOL_NAMES[number]> : TOOLS;
/**
 * Filters the tools to only include the active tools.
 * When activeTools is provided, we only include the tools that are in the list.
 *
 * @param tools - The tools to filter.
 * @param activeTools - The active tools to include.
 * @returns The filtered tools.
 */
declare function filterActiveTools<TOOLS extends ToolSet$1 | undefined, ACTIVE_TOOL_NAMES extends ActiveTools<NonNullable<TOOLS>>>({ tools, activeTools, historyTools }: {
  tools: TOOLS;
  activeTools: ACTIVE_TOOL_NAMES;
  historyTools?: ToolSet$1;
}): ActiveToolSubset<TOOLS, ACTIVE_TOOL_NAMES>;
/**
 * Prunes model messages from a list of model messages.
 *
 * @param messages - The list of model messages to prune.
 * @param reasoning - How to remove reasoning content from assistant messages. Default is `'none'`.
 * @param toolCalls - How to prune tool call/results/approval content. Default is `[]`.
 * @param emptyMessages - Whether to keep or remove messages whose content is empty after pruning. Default is `'remove'`.
 *
 * @returns The pruned list of model messages.
 */
declare function pruneMessages({ messages, reasoning, toolCalls, emptyMessages }: {
  messages: ModelMessage[];
  reasoning?: 'all' | 'before-last-message' | 'none';
  toolCalls?: 'all' | 'before-last-message' | `before-last-${number}-messages` | 'none' | Array<{
    type: 'all' | 'before-last-message' | `before-last-${number}-messages`;
    tools?: string[];
  }>;
  emptyMessages?: 'keep' | 'remove';
}): ModelMessage[];
/**
 * Detects the first chunk in a buffer.
 *
 * @param buffer - The buffer to detect the first chunk in.
 *
 * @returns The first detected chunk, or `undefined` if no chunk was detected.
 */
type ChunkDetector = (buffer: string) => string | undefined | null;
/**
 * Smooths text and reasoning streaming output.
 *
 * @param delayInMs - The delay in milliseconds between each chunk. Defaults to 10ms. Can be set to `null` to skip the delay. The delay is skipped while the document is hidden (e.g. browser background tabs), where timer throttling would otherwise stall the stream.
 * @param chunking - Controls how the text is chunked for streaming. Use "word" to stream word by word (default), "line" to stream line by line, provide a custom RegExp pattern that does not match the empty string for custom chunking, provide an Intl.Segmenter for locale-aware word segmentation (recommended for CJK languages), or provide a custom ChunkDetector function.
 *
 * @returns A transform stream that smooths text streaming output.
 */
declare function smoothStream<TOOLS extends ToolSet$1>({ delayInMs, chunking, _internal: { delay } }?: {
  delayInMs?: number | null;
  chunking?: 'word' | 'line' | RegExp | ChunkDetector | Intl.Segmenter;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    delay?: (delayInMs: number | null) => Promise<void>;
  };
}): (options: {
  tools: TOOLS;
}) => TransformStream<TextStreamPart<TOOLS>, TextStreamPart<TOOLS>>;
/**
 * Fingerprint the server-controlled, security-relevant fields of each tool in a
 * `ToolSet`: `description` (string form only), the resolved input JSON schema,
 * and `title`. Returns a map of tool name to a stable digest.
 *
 * Capture a baseline at trust time (first connect, human-reviewed) and compare
 * later fetches with {@link detectToolDrift} to catch MCP tool-definition drift
 * ("rug pull"). Baseline storage and the drift response are the app's concern.
 */
declare function fingerprintTools(tools: ToolSet$1): Promise<Record<string, string>>;
/**
 * Pure diff of two fingerprint maps produced by {@link fingerprintTools}.
 * `added`/`removed` are tools present in only one map; `changed` are tools whose
 * pinned definition differs. Uses own-property lookups so a tool literally named
 * `constructor` or `toString` diffs correctly.
 */
declare function detectToolDrift(current: Record<string, string>, baseline: Record<string, string>): {
  added: string[];
  removed: string[];
  changed: string[];
};
/**
 * The result of one underlying image model call.
 */
interface GenerateImageCall {
  /**
   * The images generated by this call.
   */
  readonly images: Array<GeneratedFile>;
  /**
   * Provider-specific metadata for this call.
   */
  readonly providerMetadata?: ImageModelV4ProviderMetadata;
  /**
   * Response metadata from the provider.
   */
  readonly response: ImageModelResponseMetadata;
  /**
   * Warnings for this call, e.g. unsupported settings.
   */
  readonly warnings: Array<Warning>;
  /**
   * Token usage for this call, if reported by the provider.
   */
  readonly usage?: ImageModelUsage;
}
/**
 * The result of a `generateImage` call.
 * It contains the images and additional information.
 */
interface GenerateImageResult {
  /**
   * The first image that was generated.
   */
  readonly image: GeneratedFile;
  /**
   * The images that were generated.
   */
  readonly images: Array<GeneratedFile>;
  /**
   * The results of the underlying image model calls.
   */
  readonly calls: Array<GenerateImageCall>;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: Array<Warning>;
  /**
   * Response metadata from the provider. There may be multiple responses if we made multiple calls to the model.
   *
   * @deprecated Use `calls` to preserve each response with its corresponding images, metadata, warnings, and usage.
   */
  readonly responses: Array<ImageModelResponseMetadata>;
  /**
   * Provider-specific metadata. They are passed through from the provider to the AI SDK and enable provider-specific
   * results that can be fully encapsulated in the provider.
   *
   * @deprecated Use the provider metadata in `calls` or on individual `images` to preserve its scope.
   */
  readonly providerMetadata: ImageModelProviderMetadata;
  /**
   * Combined token usage across all underlying provider calls for this image generation.
   */
  readonly usage: ImageModelUsage;
}
type GenerateImagePrompt = string | {
  images: Array<DataContent>;
  text?: string;
  mask?: DataContent;
};
/**
 * Generates images using an image model.
 *
 * @param model - The image model to use.
 * @param prompt - The prompt that should be used to generate the image.
 * @param n - Number of images to generate. Default: 1.
 * @param maxImagesPerCall - Maximum number of images to generate in a single API call.
 * @param size - Size of the images to generate. Must have the format `{width}x{height}`.
 * @param aspectRatio - Aspect ratio of the images to generate. Must have the format `{width}:{height}`.
 * @param seed - Seed for the image generation.
 * @param providerOptions - Additional provider-specific options that are passed through to the provider
 * as body parameters.
 * @param maxRetries - Maximum number of retries per image model call, including retries after unclassified empty responses. Empty responses marked as not retryable by the provider are not retried. Set to 0 to disable retries. Default: 2.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 *
 * @returns A result object that contains the generated images.
 */
declare function generateImage<MODEL extends ImageModel = ImageModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model: modelArg, prompt: promptArg, n, maxImagesPerCall, size, aspectRatio, seed, providerOptions: providerOptionsInput, maxRetries: maxRetriesArg, abortSignal, headers }: {
  /**
   * The image model to use.
   */
  model: MODEL;
  /**
   * The prompt that should be used to generate the image.
   */
  prompt: GenerateImagePrompt;
  /**
   * Number of images to generate.
   */
  n?: number;
  /**
   * Maximum number of images to generate in a single API call. If not provided, the model's default will be used.
   */
  maxImagesPerCall?: number;
  /**
   * Size of the images to generate. Must have the format `{width}x{height}`. If not provided, the default size will be used.
   */
  size?: `${number}x${number}`;
  /**
   * Aspect ratio of the images to generate. Must have the format `{width}:{height}`. If not provided, the default aspect ratio will be used.
   */
  aspectRatio?: `${number}:${number}`;
  /**
   * Seed for the image generation. If not provided, the default seed will be used.
   */
  seed?: number;
  /**
   * Additional provider-specific options that are passed through to the provider
   * as body parameters.
   *
   * The outer record is keyed by the provider name, and the inner
   * record is keyed by the provider-specific metadata key.
   * ```ts
   * {
   * "openai": {
   * "style": "vivid"
   * }
   * }
   * ```
   */
  providerOptions?: OPTIONS;
  /**
   * Maximum number of retries per image model call, including retries after
   * unclassified empty responses. Empty responses marked as not retryable by
   * the provider are not retried. Set to 0 to disable retries.
   *
   * @default 2
   */
  maxRetries?: number;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request.
   * Only applicable for HTTP-based providers.
   */
  headers?: Record<string, string>;
}): Promise<GenerateImageResult>;
/**
 * Provider or lower-level batch interface used for batch processing.
 */
type BatchProvider = ProviderV4 | Experimental_BatchV4;
type InferBatchModelIds<PROVIDER extends BatchProvider> = PROVIDER extends Experimental_BatchV4<infer MODEL_IDS> ? MODEL_IDS : PROVIDER extends {
  experimental_batch(): Experimental_BatchV4<infer MODEL_IDS>;
} ? MODEL_IDS : Experimental_BatchV4ModelIds;
/**
 * The persisted reference for a batch.
 */
type BatchReference = {
  readonly version: 2;
  readonly id: string;
  readonly provider: string;
};
/**
 * Serializable error information for a batch or batch item.
 */
type BatchError = Experimental_BatchV4Error;
/**
 * The latest normalized lifecycle status for a batch.
 */
type BatchStatus = Experimental_BatchV4Status;
/**
 * A batch and its latest normalized lifecycle status.
 */
type Batch = BatchReference & BatchStatus;
/**
 * One text generation request within a batch.
 */
type TextBatchRequest<ModelId extends string = string, TOOLS extends ToolSet$1 = ToolSet$1> = Prompt & LanguageModelCallOptions & {
  id: string;
  type: 'text';
  model: ModelId;
  tools?: TOOLS;
  toolChoice?: ToolChoice<NoInfer<TOOLS>>;
  toolOrder?: ToolOrder<TOOLS>;
  toolsContext?: InferToolSetContext<TOOLS>;
  providerOptions?: ProviderOptions;
};
/**
 * One image generation request within a batch.
 */
type ImageBatchRequest<ModelId extends string = string> = {
  id: string;
  type: 'image';
  model: ModelId;
  prompt: GenerateImagePrompt;
  n?: number;
  size?: `${number}x${number}`;
  aspectRatio?: `${number}:${number}`;
  seed?: number;
  providerOptions?: ProviderOptions;
};
/**
 * One request within a batch, discriminated by modality.
 */
type BatchRequest<ModelIds extends Experimental_BatchV4ModelIds = Experimental_BatchV4ModelIds, TOOLS extends ToolSet$1 = ToolSet$1> = TextBatchRequest<ModelIds['text'] & string, TOOLS> | ImageBatchRequest<ModelIds['image'] & string>;
type BatchCallOptions = {
  abortSignal?: AbortSignal;
  headers?: Record<string, string | undefined>;
  timeout?: number | {
    totalMs?: number;
  };
};
/**
 * Options for starting a batch.
 */
type StartBatchOptions<TOOLS extends ToolSet$1 = ToolSet$1, PROVIDER extends BatchProvider = BatchProvider> = {
  /**
   * Provider used to process the batch. Defaults to the global provider, or
   * the Vercel AI Gateway when no global provider is configured.
   */
  provider?: PROVIDER;
  requests: ReadonlyArray<BatchRequest<InferBatchModelIds<PROVIDER>, TOOLS>>;
  providerOptions?: ProviderOptions;
  /**
   * Specification for structured data in the text responses. Its response
   * format is sent with every text request in the batch; image requests
   * ignore it.
   *
   * Pass the same specification to `getBatchResults` as `output` to parse and
   * validate each result.
   */
  output?: Output;
  /**
   * URL that the provider should notify when the batch reaches a terminal
   * state. Providers that do not support completion webhooks return an
   * unsupported warning.
   */
  webhookUrl?: string;
} & BatchCallOptions;
/**
 * The acknowledged batch and warnings produced while starting it.
 */
type StartBatchResult = Batch & {
  readonly warnings: Experimental_BatchV4StartResult['warnings'];
};
/**
 * Options for requesting cancellation of a batch.
 */
type CancelBatchOptions = {
  provider?: BatchProvider;
  batch: BatchReference;
  providerOptions?: ProviderOptions;
} & BatchCallOptions;
/**
 * Result of requesting cancellation of a batch.
 */
type CancelBatchResult = {
  readonly providerMetadata?: ProviderMetadata;
};
/**
 * Options for listing batches.
 */
type ListBatchesOptions = {
  provider?: BatchProvider;
  providerOptions?: ProviderOptions;
  limit?: number;
  cursor?: string;
  maxRetries?: number;
} & BatchCallOptions;
/**
 * One page of listed batches.
 */
type ListBatchesResult = {
  readonly batches: Array<Batch>;
  readonly nextCursor?: string;
  readonly providerMetadata?: ProviderMetadata;
};
/**
 * Options for retrieving batch status.
 */
type GetBatchStatusOptions = {
  /**
   * Provider used to access the batch. Defaults to the global provider, or
   * the Vercel AI Gateway when no global provider is configured.
   */
  provider?: BatchProvider;
  batch: BatchReference;
  providerOptions?: ProviderOptions;
  maxRetries?: number;
} & BatchCallOptions;
/**
 * Options for retrieving batch results.
 */
type GetBatchResultsOptions<TOOLS extends ToolSet$1 = ToolSet$1, OUTPUT extends Output | undefined = undefined> = GetBatchStatusOptions & {
  /**
   * Definitions for client tools that were provided to `startBatch` requests.
   *
   * The definitions are used only to validate and normalize returned tool
   * calls. Their `execute` functions are never invoked.
   */
  tools?: TOOLS;
  /**
   * The output specification that was provided to `startBatch` requests.
   *
   * When provided, the text of each successful item is parsed and validated
   * with it. The item then has either `output` or `outputError`.
   */
  output?: OUTPUT;
};
/**
 * A normalized result for a successful text batch item.
 */
type TextBatchGenerationResult<TOOLS extends ToolSet$1 = ToolSet$1> = {
  /** Ordered normalized content, including citations, sources, and tool data. */
  readonly content: Array<ContentPart<TOOLS>>;
  readonly text: string;
  readonly finishReason: FinishReason;
  readonly rawFinishReason?: string;
  readonly usage: LanguageModelUsage;
  readonly response?: {
    readonly id?: string;
    readonly timestamp?: string;
    readonly modelId?: string;
  };
  readonly providerMetadata?: ProviderMetadata;
};
/**
 * The parsed output of a successful text batch item, or the reason it could
 * not be produced. Only present when `output` is passed to `getBatchResults`.
 *
 * A parsing failure does not fail the item: `text`, `usage` and the other
 * generation results remain available.
 */
type TextBatchOutputResult<OUTPUT extends Output | undefined> = OUTPUT extends Output ? {
  readonly output: InferCompleteOutput<OUTPUT>;
  readonly outputError?: undefined;
} | {
  readonly output?: undefined;
  /**
   * Why no output is available, e.g. the text was not valid JSON,
   * did not match the schema, or the item did not finish with a
   * complete response.
   */
  readonly outputError: BatchError;
} : unknown;
/**
 * A complete terminal result for one request in a text batch.
 */
type TextBatchItemResult<TOOLS extends ToolSet$1 = ToolSet$1, OUTPUT extends Output | undefined = undefined> = {
  readonly type: 'text';
} & ((TextBatchGenerationResult<TOOLS> & TextBatchOutputResult<OUTPUT> & {
  readonly id: string;
  readonly status: 'succeeded';
}) | {
  readonly id: string;
  readonly status: 'failed';
  readonly error: BatchError;
  readonly providerMetadata?: ProviderMetadata;
} | {
  readonly id: string;
  readonly status: 'cancelled' | 'expired';
  readonly error?: BatchError;
  readonly providerMetadata?: ProviderMetadata;
});
/**
 * A normalized result for a successful image batch item.
 */
type ImageBatchGenerationResult = {
  readonly images: Array<GeneratedFile>;
  readonly warnings: Array<Warning>;
  readonly response: ImageModelResponseMetadata;
  readonly providerMetadata?: ImageModelV4ProviderMetadata;
  readonly usage?: ImageModelUsage;
};
/**
 * A complete terminal result for one request in an image batch.
 */
type ImageBatchItemResult = {
  readonly type: 'image';
} & ((ImageBatchGenerationResult & {
  readonly id: string;
  readonly status: 'succeeded';
}) | {
  readonly id: string;
  readonly status: 'failed';
  readonly error: BatchError;
  readonly providerMetadata?: ProviderMetadata;
} | {
  readonly id: string;
  readonly status: 'cancelled' | 'expired';
  readonly error?: BatchError;
  readonly providerMetadata?: ProviderMetadata;
});
/**
 * A complete terminal result for one request in a batch.
 */
type BatchItemResult<TOOLS extends ToolSet$1 = ToolSet$1, OUTPUT extends Output | undefined = undefined> = TextBatchItemResult<TOOLS, OUTPUT> | ImageBatchItemResult;
/**
 * Requests cancellation of a batch.
 */
declare function cancelBatch({ provider, batch, providerOptions, abortSignal, headers, timeout }: CancelBatchOptions): Promise<CancelBatchResult>;
/**
 * Lists a page of batches.
 */
declare function listBatches({ provider, providerOptions, limit, cursor, maxRetries, abortSignal, headers, timeout }?: ListBatchesOptions): Promise<ListBatchesResult>;
/**
 * Starts a batch.
 */
declare function startBatch<TOOLS extends ToolSet$1, PROVIDER extends BatchProvider>({ provider, requests, providerOptions, output, webhookUrl, abortSignal, headers, timeout }: StartBatchOptions<TOOLS, PROVIDER>): Promise<StartBatchResult>;
/**
 * Retrieves the latest normalized status for a batch.
 */
declare function getBatchStatus({ provider, batch, providerOptions, maxRetries, abortSignal, headers, timeout }: GetBatchStatusOptions): Promise<BatchStatus>;
/**
 * Streams complete terminal results for the requests in a batch.
 */
declare function getBatchResults<TOOLS extends ToolSet$1, OUTPUT extends Output | undefined = undefined>({ provider, batch, tools, output, providerOptions, maxRetries, abortSignal, headers, timeout }: GetBatchResultsOptions<TOOLS, OUTPUT>): AsyncIterableStream<BatchItemResult<TOOLS, OUTPUT>>;
/**
 * The result of an `embed` call.
 * It contains the embedding, the value, and additional information.
 */
interface EmbedResult {
  /**
   * The value that was embedded.
   */
  readonly value: string;
  /**
   * The embedding of the value.
   */
  readonly embedding: Embedding;
  /**
   * The embedding token usage.
   */
  readonly usage: EmbeddingModelUsage;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: Array<Warning>;
  /**
   * Optional provider-specific metadata.
   */
  readonly providerMetadata?: ProviderMetadata;
  /**
   * Optional response data.
   */
  readonly response?: {
    /**
     * Response headers.
     */
    headers?: Record<string, string>;
    /**
     * The response body.
     */
    body?: unknown;
  };
}
/**
 * Embed a value using an embedding model. The type of the value is defined by the embedding model.
 *
 * @param model - The embedding model to use.
 * @param value - The value that should be embedded.
 *
 * @param dimensions - Requested output dimensions. Must be a positive integer. Requires provider support.
 *
 * @param maxRetries - Maximum number of retries. Set to 0 to disable retries. Default: 2.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 *
 * @param telemetry - Optional telemetry configuration.
 * @param runtimeContext - User-defined runtime context passed to callbacks and, when explicitly included, telemetry.
 *
 * @param providerOptions - Additional provider-specific options. They are passed through
 * to the provider from the AI SDK and enable provider-specific
 * functionality that can be fully encapsulated in the provider.
 *
 * @returns A result object that contains the embedding, the value, and additional information.
 */
declare function embed<RUNTIME_CONTEXT extends Context = Context, MODEL extends EmbeddingModel = EmbeddingModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model: modelArg, value, dimensions, providerOptions: providerOptionsInput, maxRetries: maxRetriesArg, abortSignal, headers, experimental_telemetry, telemetry, runtimeContext, onStart, experimental_onStart, onEnd, experimental_onEnd, _internal: { generateCallId } }: {
  /**
   * The embedding model to use.
   */
  model: MODEL;
  /**
   * The value that should be embedded.
   */
  value: string;
  /**
   * The requested number of dimensions for the output embeddings.
   * Must be a positive integer. Support and allowed values depend on the model
   * and provider implementation.
   */
  dimensions?: number;
  /**
   * Maximum number of retries per embedding model call. Set to 0 to disable retries.
   *
   * @default 2
   */
  maxRetries?: number;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request.
   * Only applicable for HTTP-based providers.
   */
  headers?: Record<string, string>;
  /**
   * Additional provider-specific options. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerOptions?: OPTIONS;
  /**
   * Optional telemetry configuration.
   */
  telemetry?: TelemetryOptions<RUNTIME_CONTEXT>;
  /**
   * Optional telemetry configuration.
   *
   * @deprecated Use `telemetry` instead. This alias will be removed in a future major release.
   */
  experimental_telemetry?: TelemetryOptions<RUNTIME_CONTEXT>;
  /**
   * User-defined runtime context. Treat runtime context as immutable.
   */
  runtimeContext?: RUNTIME_CONTEXT;
  /**
   * Callback that is called when the embed operation begins,
   * before the embedding model is called.
   */
  onStart?: Callback<EmbedStartEvent<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the embed operation begins,
   * before the embedding model is called.
   *
   * @deprecated Use `onStart` instead.
   */
  experimental_onStart?: Callback<EmbedStartEvent<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the embed operation completes,
   * after the embedding model returns.
   */
  onEnd?: Callback<EmbedEndEvent<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the embed operation completes,
   * after the embedding model returns.
   *
   * @deprecated Use `onEnd` instead.
   */
  experimental_onEnd?: Callback<EmbedEndEvent<RUNTIME_CONTEXT>>;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    generateCallId?: () => string;
  };
}): Promise<EmbedResult>;
/**
 * The result of an `embedMany` call.
 * It contains the embeddings, the values, and additional information.
 */
interface EmbedManyResult {
  /**
   * The values that were embedded.
   */
  readonly values: Array<string>;
  /**
   * The embeddings. They are in the same order as the values.
   */
  readonly embeddings: Array<Embedding>;
  /**
   * The embedding token usage.
   */
  readonly usage: EmbeddingModelUsage;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: Array<Warning>;
  /**
   * Optional provider-specific metadata.
   */
  readonly providerMetadata?: ProviderMetadata;
  /**
   * Optional raw response data.
   */
  readonly responses?: Array<{
    /**
     * Response headers.
     */
    headers?: Record<string, string>;
    /**
     * The response body.
     */
    body?: unknown;
  } | undefined>;
}
/**
 * Embed several values using an embedding model. The type of the value is defined
 * by the embedding model.
 *
 * `embedMany` automatically splits large requests into smaller chunks when the
 * model has a limit on either the number of embeddings or the UTF-8 input bytes
 * that can be processed in a single call.
 *
 * @param model - The embedding model to use.
 * @param values - The values that should be embedded.
 *
 * @param dimensions - Requested output dimensions. Must be a positive integer. Requires provider support.
 *
 * @param maxRetries - Maximum number of retries. Set to 0 to disable retries. Default: 2.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 *
 * @param maxParallelCalls - Maximum number of concurrent requests when a request is split into
 * multiple model calls. Must be greater than 0 when the model supports parallel calls.
 * Default: Infinity.
 *
 * @param telemetry - Optional telemetry configuration.
 * @param runtimeContext - User-defined runtime context passed to callbacks and, when explicitly included, telemetry.
 *
 * @param providerOptions - Additional provider-specific options. They are passed through
 * to the provider from the AI SDK and enable provider-specific
 * functionality that can be fully encapsulated in the provider.
 *
 * @returns A result object that contains the embeddings, the value, and additional information.
 */
declare function embedMany<RUNTIME_CONTEXT extends Context = Context, MODEL extends EmbeddingModel = EmbeddingModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model: modelArg, values, dimensions, maxParallelCalls, maxRetries: maxRetriesArg, abortSignal, headers, providerOptions: providerOptionsInput, experimental_telemetry, telemetry, runtimeContext, onStart, experimental_onStart, onEnd, experimental_onEnd, _internal: { generateCallId } }: {
  /**
   * The embedding model to use.
   */
  model: MODEL;
  /**
   * The values that should be embedded.
   */
  values: Array<string>;
  /**
   * The requested number of dimensions for the output embeddings.
   * Must be a positive integer. Support and allowed values depend on the model
   * and provider implementation.
   */
  dimensions?: number;
  /**
   * Maximum number of retries per embedding model call. Set to 0 to disable retries.
   *
   * @default 2
   */
  maxRetries?: number;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request.
   * Only applicable for HTTP-based providers.
   */
  headers?: Record<string, string>;
  /**
   * Optional telemetry configuration.
   */
  telemetry?: TelemetryOptions<RUNTIME_CONTEXT>;
  /**
   * Optional telemetry configuration.
   *
   * @deprecated Use `telemetry` instead. This alias will be removed in a future major release.
   */
  experimental_telemetry?: TelemetryOptions<RUNTIME_CONTEXT>;
  /**
   * User-defined runtime context. Treat runtime context as immutable.
   */
  runtimeContext?: RUNTIME_CONTEXT;
  /**
   * Additional provider-specific options. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerOptions?: OPTIONS;
  /**
   * Maximum number of concurrent requests when a request is split into multiple model calls.
   * Must be greater than 0 when the model supports parallel calls.
   *
   * @default Infinity
   */
  maxParallelCalls?: number;
  /**
   * Callback that is called when the embedMany operation begins,
   * before the embedding model is called.
   */
  onStart?: Callback<EmbedStartEvent<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the embedMany operation begins,
   * before the embedding model is called.
   *
   * @deprecated Use `onStart` instead.
   */
  experimental_onStart?: Callback<EmbedStartEvent<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the embedMany operation completes,
   * after all embedding model calls return.
   */
  onEnd?: Callback<EmbedEndEvent<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the embedMany operation completes,
   * after all embedding model calls return.
   *
   * @deprecated Use `onEnd` instead.
   */
  experimental_onEnd?: Callback<EmbedEndEvent<RUNTIME_CONTEXT>>;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    generateCallId?: () => string;
  };
}): Promise<EmbedManyResult>;
declare const symbol$19: unique symbol;
declare class InvalidStreamPartError extends AISDKError$1 {
  private readonly [symbol$19];
  readonly chunk: LanguageModelStreamPart<any>;
  constructor({ chunk, message }: {
    chunk: LanguageModelStreamPart<any>;
    message: string;
  });
  static isInstance(error: unknown): error is InvalidStreamPartError;
}
declare const symbol$18: unique symbol;
declare class InvalidToolApprovalError extends AISDKError$1 {
  private readonly [symbol$18];
  readonly approvalId: string;
  constructor({ approvalId }: {
    approvalId: string;
  });
  static isInstance(error: unknown): error is InvalidToolApprovalError;
}
declare const symbol$17: unique symbol;
declare class InvalidToolApprovalSignatureError extends AISDKError$1 {
  private readonly [symbol$17];
  readonly approvalId: string;
  readonly toolCallId: string;
  constructor({ approvalId, toolCallId, reason }: {
    approvalId: string;
    toolCallId: string;
    reason: string;
  });
  static isInstance(error: unknown): error is InvalidToolApprovalSignatureError;
}
declare const symbol$16: unique symbol;
declare class ToolCallNotFoundForApprovalError extends AISDKError$1 {
  private readonly [symbol$16];
  readonly toolCallId: string;
  readonly approvalId: string;
  constructor({ toolCallId, approvalId }: {
    toolCallId: string;
    approvalId: string;
  });
  static isInstance(error: unknown): error is ToolCallNotFoundForApprovalError;
}
declare const symbol$15: unique symbol;
declare class MissingToolResultsError extends AISDKError$1 {
  private readonly [symbol$15];
  readonly toolCallIds: string[];
  constructor({ toolCallIds }: {
    toolCallIds: string[];
  });
  static isInstance(error: unknown): error is MissingToolResultsError;
}
declare const symbol$14: unique symbol;
/**
 * Thrown when no image could be generated. This can have multiple causes:
 *
 * - The model failed to generate a response.
 * - The model generated a response that could not be parsed.
 */
declare class NoImageGeneratedError extends AISDKError$1 {
  private readonly [symbol$14];
  /**
   * The results of the underlying image model calls.
   */
  readonly calls: Array<GenerateImageCall> | undefined;
  /**
   * The response metadata for each call.
   */
  readonly responses: Array<ImageModelResponseMetadata> | undefined;
  constructor({ message, cause, calls, responses }: {
    message?: string;
    cause?: Error;
    calls?: Array<GenerateImageCall>;
    responses?: Array<ImageModelResponseMetadata>;
  });
  static isInstance(error: unknown): error is NoImageGeneratedError;
}
declare const symbol$13: unique symbol;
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
declare class NoObjectGeneratedError extends AISDKError$1 {
  private readonly [symbol$13];
  /**
   * The text that was generated by the model. This can be the raw text or the tool call text, depending on the model.
   */
  readonly text: string | undefined;
  /**
   * The response metadata.
   */
  readonly response: Omit<LanguageModelResponseMetadata, 'messages'> | undefined;
  /**
   * The usage of the model.
   */
  readonly usage: LanguageModelUsage | undefined;
  /**
   * Reason why the model finished generating a response.
   */
  readonly finishReason: FinishReason | undefined;
  constructor({ message, cause, text, response, usage, finishReason }: {
    message?: string;
    cause?: Error;
    text?: string;
    response: Omit<LanguageModelResponseMetadata, 'messages'>;
    usage: LanguageModelUsage;
    finishReason: FinishReason;
  });
  static isInstance(error: unknown): error is NoObjectGeneratedError;
}
declare const symbol$12: unique symbol;
/**
 * Thrown when no LLM output was generated, e.g. because of errors.
 */
declare class NoOutputGeneratedError extends AISDKError$1 {
  private readonly [symbol$12];
  constructor({ message, cause }?: {
    message?: string;
    cause?: Error;
  });
  static isInstance(error: unknown): error is NoOutputGeneratedError;
}
declare const symbol$11: unique symbol;
/**
 * Error that is thrown when no speech audio was generated.
 */
declare class NoSpeechGeneratedError extends AISDKError$1 {
  private readonly [symbol$11];
  readonly responses: Array<SpeechModelResponseMetadata>;
  constructor(options: {
    responses: Array<SpeechModelResponseMetadata>;
    cause?: unknown;
  });
  static isInstance(error: unknown): error is NoSpeechGeneratedError;
}
declare const symbol$10: unique symbol;
/**
 * Error that is thrown when no transcript was generated.
 */
declare class NoTranscriptGeneratedError extends AISDKError$1 {
  private readonly [symbol$10];
  readonly responses: Array<TranscriptionModelResponseMetadata>;
  constructor({ cause, responses }: {
    /**
     * The provider error reported in the stream before it ended without a
     * transcript, if any.
     */
    cause?: unknown;
    responses: Array<TranscriptionModelResponseMetadata>;
  });
  static isInstance(error: unknown): error is NoTranscriptGeneratedError;
}
/**
 * Response metadata for speech translation model calls.
 *
 * Experimental: part of the experimental speech translation modality and may
 * change in patch releases.
 */
type SpeechTranslationModelResponseMetadata = {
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
declare const symbol$9: unique symbol;
/**
 * Error that is thrown when no translation was generated.
 */
declare class NoTranslationGeneratedError extends AISDKError$1 {
  private readonly [symbol$9];
  readonly response: SpeechTranslationModelResponseMetadata;
  constructor({ cause, response }: {
    /**
     * The provider error reported in the stream before it ended without a
     * translation, if any.
     */
    cause?: unknown;
    response: SpeechTranslationModelResponseMetadata;
  });
  static isInstance(error: unknown): error is NoTranslationGeneratedError;
}
/**
 * Response metadata for a video model call.
 */
type VideoModelResponseMetadata = {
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
   * Provider-specific metadata for this call.
   * When multiple calls are made (n > maxVideosPerCall), each response
   * contains its own providerMetadata, allowing lossless per-call access.
   */
  providerMetadata?: SharedV4ProviderMetadata;
};
declare const symbol$8: unique symbol;
declare class NoVideoGeneratedError extends AISDKError$1 {
  private readonly [symbol$8];
  readonly responses: Array<VideoModelResponseMetadata>;
  constructor({ message, cause, responses }: {
    message?: string;
    cause?: unknown;
    responses: Array<VideoModelResponseMetadata>;
  });
  static isInstance(error: unknown): error is NoVideoGeneratedError;
  /**
   * @deprecated use `isInstance` instead
   */
  static isNoVideoGeneratedError(error: unknown): error is NoVideoGeneratedError;
  /**
   * @deprecated Do not use this method. It will be removed in the next major version.
   */
  toJSON(): {
    name: string;
    message: string;
    stack: string | undefined;
    cause: unknown;
    responses: VideoModelResponseMetadata[];
  };
}
declare const symbol$7: unique symbol;
/**
 * Error reported by a provider after a model response stream has started.
 */
declare class StreamProviderError extends AISDKError$1 {
  private readonly [symbol$7];
  /**
   * Provider-defined error type, when supplied by the provider.
   */
  readonly type?: string;
  /**
   * Provider-defined error code, when supplied by the provider.
   */
  readonly code?: string | number;
  /**
   * HTTP-equivalent status code, when supplied by or inferable from the
   * provider error metadata.
   */
  readonly statusCode?: number;
  /**
   * Whether retrying the model call may succeed.
   */
  readonly isRetryable: boolean;
  /**
   * Original provider error payload.
   */
  readonly data?: unknown;
  constructor({ message, type, code, statusCode, isRetryable, data, cause }: {
    message: string;
    type?: string;
    code?: string | number;
    statusCode?: number;
    isRetryable?: boolean;
    data?: unknown;
    cause?: unknown;
  });
  static isInstance(error: unknown): error is StreamProviderError;
}
declare const symbol$6: unique symbol;
declare class ToolCallRepairError extends AISDKError$1 {
  private readonly [symbol$6];
  readonly originalError: NoSuchToolError | InvalidToolInputError;
  constructor({ cause, originalError, message }: {
    message?: string;
    cause: unknown;
    originalError: NoSuchToolError | InvalidToolInputError;
  });
  static isInstance(error: unknown): error is ToolCallRepairError;
}
declare const symbol$5: unique symbol;
type EnforcedToolChoice = Extract<LanguageModelV4ToolChoice, {
  type: 'none';
} | {
  type: 'required';
} | {
  type: 'tool';
}>;
/**
 * Thrown when a model response does not satisfy an enforced tool choice.
 */
declare class ToolChoiceViolationError extends AISDKError$1 {
  private readonly [symbol$5];
  /**
   * The tool choice that the model response did not satisfy.
   */
  readonly toolChoice: EnforcedToolChoice;
  /**
   * Reason why the model finished generating the response.
   */
  readonly finishReason: FinishReason;
  /**
   * The provider that returned the response.
   */
  readonly provider: string;
  /**
   * The model that returned the response.
   */
  readonly modelId: string;
  /**
   * The normalized content returned by the model.
   *
   * This can be inspected to recover a tool call that the provider returned as
   * text or reasoning instead of a structured tool call.
   */
  readonly content: Array<LanguageModelV4Content>;
  constructor({ toolChoice, finishReason, provider, modelId, content, message }: {
    toolChoice: EnforcedToolChoice;
    finishReason: FinishReason;
    provider: string;
    modelId: string;
    content: Array<LanguageModelV4Content>;
    message?: string;
  });
  static isInstance(error: unknown): error is ToolChoiceViolationError;
}
/**
 * Error that is thrown when a model with an unsupported version is used.
 */
declare class UnsupportedModelVersionError extends AISDKError$1 {
  readonly version: string;
  readonly provider: string;
  readonly modelId: string;
  constructor(options: {
    version: string;
    provider: string;
    modelId: string;
  });
}
declare const symbol$4: unique symbol;
declare class InvalidDataContentError extends AISDKError$1 {
  private readonly [symbol$4];
  readonly content: unknown;
  constructor({ content, cause, message }: {
    content: unknown;
    cause?: unknown;
    message?: string;
  });
  static isInstance(error: unknown): error is InvalidDataContentError;
}
declare const symbol$3: unique symbol;
declare class InvalidMessageRoleError extends AISDKError$1 {
  private readonly [symbol$3];
  readonly role: string;
  constructor({ role, message }: {
    role: string;
    message?: string;
  });
  static isInstance(error: unknown): error is InvalidMessageRoleError;
}
declare const symbol$2: unique symbol;
declare class MessageConversionError extends AISDKError$1 {
  private readonly [symbol$2];
  readonly originalMessage: Omit<UIMessage, 'id'>;
  constructor({ originalMessage, message }: {
    originalMessage: Omit<UIMessage, 'id'>;
    message: string;
  });
  static isInstance(error: unknown): error is MessageConversionError;
}
declare const symbol$1: unique symbol;
type RetryErrorReason = 'maxRetriesExceeded' | 'errorNotRetryable' | 'abort';
declare class RetryError extends AISDKError$1 {
  private readonly [symbol$1];
  readonly reason: RetryErrorReason;
  readonly lastError: unknown;
  readonly errors: Array<unknown>;
  constructor({ message, reason, errors }: {
    message: string;
    reason: RetryErrorReason;
    errors: Array<unknown>;
  });
  static isInstance(error: unknown): error is RetryError;
}
/** @deprecated Use `Experimental_DecisionUnsupportedQuestionTypeError` instead. */
declare const Experimental_EvaluationUnsupportedQuestionTypeError: typeof Experimental_DecisionUnsupportedQuestionTypeError$1;
/** @deprecated Use `Experimental_DecisionUnsupportedQuestionTypeError` instead. */
type Experimental_EvaluationUnsupportedQuestionTypeError = Experimental_DecisionUnsupportedQuestionTypeError$1;
/** Decide answers to typed questions against one shared state. Experimental. */
declare function decide<const QUESTIONS extends Record<string, Experimental_DecisionModelV4Question>, RUNTIME_CONTEXT extends Context = Context, MODEL extends DecisionModel = DecisionModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model: modelArg, state, questions, maxOutputTokens, reasoning, maxRetries, abortSignal, experimental_download: download, headers, providerOptions: providerOptionsInput, telemetry, runtimeContext, onStart, onEnd, _internal: { generateCallId } }: {
  /** A decision model instance or an ID resolved by the configured default provider. */
  model: MODEL;
  state: DecisionState;
  questions: QUESTIONS;
  /** Maximum output tokens for supported models. Must be an integer >= 1. */
  maxOutputTokens?: number;
  /** Reasoning effort for supported models. Language-model adapters default to none. */
  reasoning?: Experimental_DecisionModelV4CallOptions['reasoning'];
  /** Maximum retries for transient provider failures. Defaults to 2. */
  maxRetries?: number;
  abortSignal?: AbortSignal;
  /**
   * Download function required for URL-backed file state. Use createDownload({ fetch })
   * with a DNS-protected transport for untrusted URLs. The model's fetch is not used.
   */
  experimental_download?: DownloadFunction;
  headers?: Record<string, string>;
  providerOptions?: OPTIONS;
  /** Optional telemetry configuration. */
  telemetry?: TelemetryOptions<RUNTIME_CONTEXT>;
  /** User-defined runtime context. Treat runtime context as immutable. */
  runtimeContext?: RUNTIME_CONTEXT;
  /** Called when the decide operation begins. */
  onStart?: Callback<DecideStartEvent<RUNTIME_CONTEXT>>;
  /** Called when the decide operation completes. */
  onEnd?: Callback<DecideEndEvent<RUNTIME_CONTEXT>>;
  /** Internal. For test use only. May change without notice. */
  _internal?: {
    generateCallId?: () => string;
  };
}): Promise<DecisionResult<QUESTIONS>>;
/** @deprecated Use `experimental_decide` instead. */
declare const experimental_evaluate: typeof decide;
/** @deprecated Use `Experimental_DecideStartEvent` instead. */
type Experimental_EvaluateStartEvent<RUNTIME_CONTEXT extends Context = Context> = DecideStartEvent<RUNTIME_CONTEXT>;
/** @deprecated Use `Experimental_DecideEndEvent` instead. */
type Experimental_EvaluateEndEvent<RUNTIME_CONTEXT extends Context = Context> = DecideEndEvent<RUNTIME_CONTEXT>;
/** @deprecated Use `Experimental_DecisionModelCallStartEvent` instead. */
type Experimental_EvaluationModelCallStartEvent = DecisionModelCallStartEvent;
/** @deprecated Use `Experimental_DecisionModelCallEndEvent` instead. */
type Experimental_EvaluationModelCallEndEvent = DecisionModelCallEndEvent;
/** @deprecated Use `Experimental_DecisionModel` instead. */
type Experimental_EvaluationModel = DecisionModel;
/** @deprecated Use `Experimental_DecisionQuestion` instead. */
type Experimental_EvaluationQuestion = Experimental_DecisionModelV4Question;
/** @deprecated Use `Experimental_DecisionAnswer` instead. */
type Experimental_EvaluationAnswer<QUESTION extends Experimental_DecisionModelV4Question> = DecisionAnswer<QUESTION>;
/** @deprecated Use `Experimental_DecisionResult` instead. */
type Experimental_EvaluationResult<QUESTIONS extends Record<string, Experimental_DecisionModelV4Question>> = DecisionResult<QUESTIONS>;
/** Extract typed field values from one shared state. Experimental. */
declare function extract<const FIELDS extends Record<string, Experimental_ExtractionModelV4Field>, RUNTIME_CONTEXT extends Context = Context, MODEL extends ExtractionModel = ExtractionModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model: modelArg, state, fields, referenceDate, maxOutputTokens, reasoning, maxRetries, abortSignal, experimental_download: download, headers, providerOptions: providerOptionsInput, telemetry, runtimeContext, onStart, onEnd, _internal: { generateCallId } }: {
  /** An extraction model instance or an ID resolved by the configured default provider. */
  model: MODEL;
  state: DecisionState;
  fields: FIELDS;
  /** `YYYY-MM-DD` date that anchors relative dates and dates without a year. */
  referenceDate?: string;
  /** Maximum output tokens for supported models. Must be an integer >= 1. */
  maxOutputTokens?: number;
  /** Reasoning effort for supported models. */
  reasoning?: Experimental_ExtractionModelV4CallOptions['reasoning'];
  /** Maximum retries for transient provider failures. Defaults to 2. */
  maxRetries?: number;
  abortSignal?: AbortSignal;
  /**
   * Download function required for URL-backed file state. Use createDownload({ fetch })
   * with a DNS-protected transport for untrusted URLs. The model's fetch is not used.
   */
  experimental_download?: DownloadFunction;
  headers?: Record<string, string>;
  providerOptions?: OPTIONS;
  /** Optional telemetry configuration. */
  telemetry?: TelemetryOptions<RUNTIME_CONTEXT>;
  /** User-defined runtime context. Treat runtime context as immutable. */
  runtimeContext?: RUNTIME_CONTEXT;
  /** Called when the extract operation begins. */
  onStart?: Callback<ExtractStartEvent<RUNTIME_CONTEXT>>;
  /** Called when the extract operation completes. */
  onEnd?: Callback<ExtractEndEvent<RUNTIME_CONTEXT>>;
  /** Internal. For test use only. May change without notice. */
  _internal?: {
    generateCallId?: () => string;
  };
}): Promise<ExtractionResult<FIELDS>>;
/**
 * The result of a `generateObject` call.
 */
interface GenerateObjectResult<OBJECT> {
  /**
   * The generated object (typed according to the schema).
   */
  readonly object: OBJECT;
  /**
   * The reasoning that was used to generate the object.
   * Concatenated from all reasoning parts.
   */
  readonly reasoning: string | undefined;
  /**
   * The reason why the generation finished.
   */
  readonly finishReason: FinishReason;
  /**
   * The token usage of the generated response.
   */
  readonly usage: LanguageModelUsage;
  /**
   * Warnings from the model provider (e.g. unsupported settings).
   */
  readonly warnings: CallWarning[] | undefined;
  /**
   * Additional request information.
   */
  readonly request: Omit<LanguageModelRequestMetadata, 'messages'>;
  /**
   * Additional response information.
   */
  readonly response: Omit<LanguageModelResponseMetadata, 'messages'>;
  /**
   * Additional provider-specific metadata. They are passed through
   * from the provider to the AI SDK and enable provider-specific
   * results that can be fully encapsulated in the provider.
   */
  readonly providerMetadata: ProviderMetadata | undefined;
  /**
   * Converts the object to a JSON response.
   * The response will have a status code of 200 and a content type of `application/json; charset=utf-8`.
   */
  toJsonResponse(init?: ResponseInit): Response;
}
/**
 * A function that attempts to repair the raw output of the model
 * to enable JSON parsing.
 *
 * Should return the repaired text or null if the text cannot be repaired.
 */
type RepairTextFunction = (options: {
  text: string;
  error: JSONParseError$1 | TypeValidationError$1;
}) => Promise<string | null>;
/**
 * Generate a structured, typed object for a given prompt and schema using a language model.
 *
 * This function does not stream the output. If you want to stream the output, use `streamObject` instead.
 *
 * @param model - The language model to use.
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
 * @param maxRetries - Maximum number of retries. Set to 0 to disable retries. Default: 2.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 *
 * @param schema - The schema of the object that the model should generate.
 * @param schemaName - Optional name of the output that should be generated.
 * Used by some providers for additional LLM guidance, e.g.
 * via tool or schema name.
 * @param schemaDescription - Optional description of the output that should be generated.
 * Used by some providers for additional LLM guidance, e.g.
 * via tool or schema description.
 *
 * @param output - The type of the output.
 *
 * - 'object': The output is an object.
 * - 'array': The output is an array.
 * - 'enum': The output is an enum.
 * - 'no-schema': The output is not a schema.
 *
 * @param repairText - A function that attempts to repair the raw output of the model
 * to enable JSON parsing.
 * @param experimental_repairText - Deprecated alias for `repairText`.
 *
 * @param telemetry - Optional telemetry configuration.
 *
 * @param providerOptions - Additional provider-specific options. They are passed through
 * to the provider from the AI SDK and enable provider-specific
 * functionality that can be fully encapsulated in the provider.
 *
 * @param onStart - Callback invoked when generation begins, before the LLM call.
 * @param experimental_onStart - Deprecated alias for `onStart`.
 * @param onStepStart - Callback invoked when the model call begins.
 * @param experimental_onStepStart - Deprecated alias for `onStepStart`.
 * @param onStepEnd - Callback invoked when the model call completes with the raw result.
 * @param onStepFinish - Deprecated alias for `onStepEnd`.
 * @param onFinish - Callback invoked when the entire operation completes with the parsed object.
 *
 * @returns
 * A result object that contains the generated object, the finish reason, the token usage, and additional information.
 *
 * @deprecated Use `generateText` with an `output` setting instead.
 */
declare function generateObject<SCHEMA extends FlexibleSchema$1<unknown> = FlexibleSchema$1<JSONValue>, OUTPUT extends 'object' | 'array' | 'enum' | 'no-schema' = InferSchema$1<SCHEMA> extends string ? 'enum' : 'object', RESULT = OUTPUT extends 'array' ? Array<InferSchema$1<SCHEMA>> : InferSchema$1<SCHEMA>, MODEL extends LanguageModel = LanguageModel, const OPTIONS extends LanguageModelProviderOptionsInput<MODEL, OPTIONS> = LanguageModelProviderOptionsInput<MODEL, never>>(options: Omit<LanguageModelCallOptions, 'stopSequences'> & Omit<RequestOptions, 'timeout'> & Prompt & (OUTPUT extends 'enum' ? {
  /**
   * The enum values that the model should use.
   */
  enum: Array<RESULT>;
  output: 'enum';
} : OUTPUT extends 'no-schema' ? {} : {
  /**
   * The schema of the object that the model should generate.
   */
  schema: SCHEMA;
  /**
   * Optional name of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g.
   * via tool or schema name.
   */
  schemaName?: string;
  /**
   * Optional description of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g.
   * via tool or schema description.
   */
  schemaDescription?: string;
}) & {
  output?: OUTPUT;
  /**
   * The language model to use.
   */
  model: MODEL;
  /**
   * A function that attempts to repair the raw output of the model
   * to enable JSON parsing.
   */
  repairText?: RepairTextFunction;
  /**
   * A function that attempts to repair the raw output of the model
   * to enable JSON parsing.
   *
   * @deprecated Use `repairText` instead.
   */
  experimental_repairText?: RepairTextFunction;
  /**
   * Optional telemetry configuration.
   */
  telemetry?: TelemetryOptions;
  /**
   * Optional telemetry configuration.
   *
   * @deprecated Use `telemetry` instead. This alias will be removed in a future major release.
   */
  experimental_telemetry?: TelemetryOptions;
  /**
   * Custom download function to use for URLs.
   *
   * By default, files are downloaded if the model does not support the URL for the given media type.
   */
  experimental_download?: DownloadFunction | undefined;
  /**
   * Additional provider-specific options. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerOptions?: OPTIONS;
  /**
   * Callback that is called when the generateObject operation begins,
   * before the LLM call is made.
   */
  onStart?: Callback<GenerateObjectStartEvent>;
  /**
   * Callback that is called when the generateObject operation begins,
   * before the LLM call is made.
   *
   * @deprecated Use `onStart` instead.
   */
  experimental_onStart?: Callback<GenerateObjectStartEvent>;
  /**
   * Callback that is called when the model call (step) begins,
   * before the provider is called.
   */
  onStepStart?: Callback<GenerateObjectStepStartEvent>;
  /**
   * Callback that is called when the model call (step) begins,
   * before the provider is called.
   *
   * @deprecated Use `onStepStart` instead.
   */
  experimental_onStepStart?: Callback<GenerateObjectStepStartEvent>;
  /**
   * Callback that is called when the model call (step) completes,
   * with the raw result before JSON parsing.
   */
  onStepEnd?: Callback<GenerateObjectStepEndEvent>;
  /**
   * Callback that is called when the model call (step) completes,
   * with the raw result before JSON parsing.
   *
   * @deprecated Use `onStepEnd` instead.
   */
  onStepFinish?: Callback<GenerateObjectStepEndEvent>;
  /**
   * Callback that is called when the entire operation completes
   * with the final parsed and validated object.
   */
  onFinish?: Callback<GenerateObjectEndEvent<RESULT>>;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    generateId?: () => string;
    currentDate?: () => Date;
  };
}): Promise<GenerateObjectResult<RESULT>>;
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
declare function consumeStream({ stream, onError, abortSignal }: {
  stream: ReadableStream;
  onError?: (error: unknown) => void;
  abortSignal?: AbortSignal;
}): Promise<void>;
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
declare function cosineSimilarity(vector1: number[], vector2: number[]): number;
type DownloadRequest = {
  url: URL;
  abortSignal?: AbortSignal;
};
type DownloadResult = {
  data: Uint8Array;
  mediaType: string | undefined;
};
/**
 * Download function created by `createDownload()`.
 *
 * Called with a single request, it downloads that URL. This is the shape
 * expected by the `download` option of `transcribe()` and
 * `experimental_generateVideo()`.
 *
 * Called with an array of requests, it behaves like the default
 * `experimental_download` function of `generateText()` and `streamText()`:
 * URLs the model supports are passed through (`null`), all others are
 * downloaded.
 */
type Download = {
  (request: DownloadRequest): Promise<DownloadResult>;
  (requests: Parameters<DownloadFunction>[0]): Promise<Awaited<ReturnType<DownloadFunction>>>;
};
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
declare function createDownload(options?: {
  maxBytes?: number;
  fetch?: FetchFunction;
}): Download;
/**
 * Converts a base64-encoded data URL of type text/* to a text string.
 *
 * @deprecated Use `await (await fetch(dataUrl)).text()` or decode the base64
 * payload directly. Will be removed in the next major version.
 * @throws {InvalidArgumentError} If the data URL is malformed or cannot be decoded.
 */
declare function getTextFromDataUrl(dataUrl: string): string;
type Job = () => Promise<void>;
declare class SerialJobExecutor {
  private queue;
  private isProcessing;
  private idleWaiters;
  private processQueue;
  run(job: Job): Promise<void>;
  waitForIdle(): Promise<void>;
}
/**
 * The result of a `streamObject` call that contains the partial object stream and additional information.
 */
interface StreamObjectResult<PARTIAL, RESULT, ELEMENT_STREAM> {
  /**
   * Warnings from the model provider (e.g. unsupported settings)
   */
  readonly warnings: Promise<CallWarning[] | undefined>;
  /**
   * The token usage of the generated response. Resolved when the response is finished.
   */
  readonly usage: Promise<LanguageModelUsage>;
  /**
   * Additional provider-specific metadata. They are passed through
   * from the provider to the AI SDK and enable provider-specific
   * results that can be fully encapsulated in the provider.
   */
  readonly providerMetadata: Promise<ProviderMetadata | undefined>;
  /**
   * Additional request information from the last step.
   */
  readonly request: Promise<Omit<LanguageModelRequestMetadata, 'messages'>>;
  /**
   * Additional response information.
   */
  readonly response: Promise<Omit<LanguageModelResponseMetadata, 'messages'>>;
  /**
   * The reason why the generation finished. Taken from the last step.
   *
   * Resolved when the response is finished.
   */
  readonly finishReason: Promise<FinishReason>;
  /**
   * The generated object (typed according to the schema). Resolved when the response is finished.
   */
  readonly object: Promise<RESULT>;
  /**
   * Stream of partial objects. It gets more complete as the stream progresses.
   *
   * Note that the partial object is not validated.
   * If you want to be certain that the actual content matches your schema, you need to implement your own validation for partial results.
   */
  readonly partialObjectStream: AsyncIterableStream<PARTIAL>;
  /**
   * Stream over complete array elements. Only available if the output strategy is set to `array`.
   */
  readonly elementStream: ELEMENT_STREAM;
  /**
   * Text stream of the JSON representation of the generated object. It contains text chunks.
   * When the stream is finished, the object is valid JSON that can be parsed.
   */
  readonly textStream: AsyncIterableStream<string>;
  /**
   * Stream of different types of events, including partial objects, errors, and finish events.
   * Only errors that stop the stream, such as network errors, are thrown.
   */
  readonly fullStream: AsyncIterableStream<ObjectStreamPart<PARTIAL>>;
  /**
   * Writes text delta output to a Node.js response-like object.
   * It sets a `Content-Type` header to `text/plain; charset=utf-8` and
   * writes each text delta as a separate chunk.
   *
   * @param response A Node.js response-like object (ServerResponse).
   * @param init Optional headers, status code, and status text.
   */
  pipeTextStreamToResponse(response: ServerResponse$1, init?: ResponseInit): Promise<void>;
  /**
   * Creates a simple text stream response.
   * The response has a `Content-Type` header set to `text/plain; charset=utf-8`.
   * Each text delta is encoded as UTF-8 and sent as a separate chunk.
   * Non-text-delta events are ignored.
   *
   * @param init Optional headers, status code, and status text.
   */
  toTextStreamResponse(init?: ResponseInit): Response;
}
type ObjectStreamPart<PARTIAL> = {
  type: 'object';
  object: PARTIAL;
} | {
  type: 'text-delta';
  textDelta: string;
} | {
  type: 'error';
  error: unknown;
} | {
  type: 'finish';
  finishReason: FinishReason;
  usage: LanguageModelUsage;
  response: Omit<LanguageModelResponseMetadata, 'messages'>;
  providerMetadata?: ProviderMetadata;
};
/**
 * Callback that is set using the `onError` option.
 *
 * @param event - The event that is passed to the callback.
 */
type StreamObjectOnErrorCallback = (event: {
  error: unknown;
}) => Promise<void> | void;
/**
 * Callback that is set using the `onFinish` option.
 *
 * @param event - The event that is passed to the callback.
 */
type StreamObjectOnFinishCallback<RESULT> = (event: {
  /**
   * The token usage of the generated response.
   */
  usage: LanguageModelUsage;
  /**
   * The generated object. Can be undefined if the final object does not match the schema.
   */
  object: RESULT | undefined;
  /**
   * Optional error object. This is e.g. a TypeValidationError when the final object does not match the schema.
   */
  error: unknown | undefined;
  /**
   * Response metadata.
   */
  response: LanguageModelResponseMetadata;
  /**
   * Warnings from the model provider (e.g. unsupported settings).
   */
  warnings?: CallWarning[];
  /**
   * Additional provider-specific metadata. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerMetadata: ProviderMetadata | undefined;
}) => Promise<void> | void;
/**
 * Generate a structured, typed object for a given prompt and schema using a language model.
 *
 * This function streams the output. If you do not want to stream the output, use `generateObject` instead.
 *
 * @param model - The language model to use.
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
 * @param maxRetries - Maximum number of retries. Set to 0 to disable retries. Default: 2.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 *
 * @param schema - The schema of the object that the model should generate.
 * @param schemaName - Optional name of the output that should be generated.
 * Used by some providers for additional LLM guidance, e.g.
 * via tool or schema name.
 * @param schemaDescription - Optional description of the output that should be generated.
 * Used by some providers for additional LLM guidance, e.g.
 * via tool or schema description.
 *
 * @param output - The type of the output.
 *
 * - 'object': The output is an object.
 * - 'array': The output is an array.
 * - 'enum': The output is an enum.
 * - 'no-schema': The output is not a schema.
 *
 * @param repairText - A function that attempts to repair the raw output of the model
 * to enable JSON parsing.
 * @param experimental_repairText - Deprecated alias for `repairText`.
 *
 * @param telemetry - Optional telemetry configuration.
 *
 * @param providerOptions - Additional provider-specific options. They are passed through
 * to the provider from the AI SDK and enable provider-specific
 * functionality that can be fully encapsulated in the provider.
 *
 * @returns
 * A result object for accessing the partial object stream and additional information.
 *
 * @deprecated Use `streamText` with an `output` setting instead.
 */
declare function streamObject<SCHEMA extends FlexibleSchema$1<unknown> = FlexibleSchema$1<JSONValue>, OUTPUT extends 'object' | 'array' | 'enum' | 'no-schema' = InferSchema$1<SCHEMA> extends string ? 'enum' : 'object', RESULT = OUTPUT extends 'array' ? Array<InferSchema$1<SCHEMA>> : InferSchema$1<SCHEMA>, MODEL extends LanguageModel = LanguageModel, const OPTIONS extends LanguageModelProviderOptionsInput<MODEL, OPTIONS> = LanguageModelProviderOptionsInput<MODEL, never>>(options: Omit<LanguageModelCallOptions, 'stopSequences'> & Omit<RequestOptions, 'timeout'> & Prompt & (OUTPUT extends 'enum' ? {
  /**
   * The enum values that the model should use.
   */
  enum: Array<RESULT>;
  output: 'enum';
} : OUTPUT extends 'no-schema' ? {} : {
  /**
   * The schema of the object that the model should generate.
   */
  schema: SCHEMA;
  /**
   * Optional name of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g.
   * via tool or schema name.
   */
  schemaName?: string;
  /**
   * Optional description of the output that should be generated.
   * Used by some providers for additional LLM guidance, e.g.
   * via tool or schema description.
   */
  schemaDescription?: string;
}) & {
  output?: OUTPUT;
  /**
   * The language model to use.
   */
  model: MODEL;
  /**
   * A function that attempts to repair the raw output of the model
   * to enable JSON parsing.
   */
  repairText?: RepairTextFunction;
  /**
   * A function that attempts to repair the raw output of the model
   * to enable JSON parsing.
   *
   * @deprecated Use `repairText` instead.
   */
  experimental_repairText?: RepairTextFunction;
  /**
   * Optional telemetry configuration.
   */
  telemetry?: TelemetryOptions;
  /**
   * Optional telemetry configuration.
   *
   * @deprecated Use `telemetry` instead. This alias will be removed in a future major release.
   */
  experimental_telemetry?: TelemetryOptions;
  /**
   * Custom download function to use for URLs.
   *
   * By default, files are downloaded if the model does not support the URL for the given media type.
   */
  experimental_download?: DownloadFunction | undefined;
  /**
   * Additional provider-specific options. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerOptions?: OPTIONS;
  /**
   * Callback that is called when the streamObject operation begins,
   * before the LLM call is made.
   */
  onStart?: Callback<GenerateObjectStartEvent>;
  /**
   * Callback that is called when the streamObject operation begins,
   * before the LLM call is made.
   *
   * @deprecated Use `onStart` instead.
   */
  experimental_onStart?: Callback<GenerateObjectStartEvent>;
  /**
   * Callback that is called when the model call (step) begins,
   * before the provider is called.
   */
  onStepStart?: Callback<GenerateObjectStepStartEvent>;
  /**
   * Callback that is called when the model call (step) begins,
   * before the provider is called.
   *
   * @deprecated Use `onStepStart` instead.
   */
  experimental_onStepStart?: Callback<GenerateObjectStepStartEvent>;
  /**
   * Callback that is called when the model streaming step completes,
   * with the raw accumulated text before final schema validation.
   */
  onStepEnd?: Callback<GenerateObjectStepEndEvent>;
  /**
   * Callback that is called when the model streaming step completes,
   * with the raw accumulated text before final schema validation.
   *
   * @deprecated Use `onStepEnd` instead.
   */
  onStepFinish?: Callback<GenerateObjectStepEndEvent>;
  /**
   * Callback that is invoked when an error occurs during streaming.
   * You can use it to log errors.
   * The stream processing will pause until the callback promise is resolved.
   */
  onError?: StreamObjectOnErrorCallback;
  /**
   * Callback that is called when the LLM response and the final object validation are finished.
   */
  onFinish?: Callback<GenerateObjectEndEvent<RESULT>>;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    generateId?: () => string;
    currentDate?: () => Date;
    now?: () => number;
  };
}): StreamObjectResult<OUTPUT extends 'enum' ? string : OUTPUT extends 'array' ? RESULT : DeepPartial<RESULT>, OUTPUT extends 'array' ? RESULT : RESULT, OUTPUT extends 'array' ? RESULT extends Array<infer U> ? AsyncIterableStream<U> : never : never>;
/**
 * A generated audio file.
 */
interface GeneratedAudioFile extends GeneratedFile {
  /**
   * Audio format of the file (e.g., 'mp3', 'wav', etc.)
   */
  readonly format: string;
}
/**
 * The result of a `generateSpeech` call.
 * It contains the audio data and additional information.
 */
interface SpeechResult {
  /**
   * The generated audio file with the audio data.
   */
  readonly audio: GeneratedAudioFile;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: Array<Warning>;
  /**
   * Response metadata from the provider. There may be multiple responses if we made multiple calls to the model.
   */
  readonly responses: Array<SpeechModelResponseMetadata>;
  /**
   * Provider metadata from the provider.
   */
  readonly providerMetadata: Record<string, JSONObject>;
}
/**
 * Generates speech audio using a speech model.
 *
 * @param model - The speech model to use.
 * @param text - The text to convert to speech.
 * @param voice - The voice to use for speech generation.
 * @param outputFormat - The output format to use for speech generation e.g. "mp3", "wav", etc.
 * @param instructions - Instructions for the speech generation e.g. "Speak in a slow and steady tone".
 * @param speed - The speed of the speech generation.
 * @param language - The language for speech generation (ISO 639-1 code e.g. "en", "es", "fr") or "auto" for automatic detection.
 * @param providerOptions - Additional provider-specific options that are passed through to the provider
 * as body parameters.
 * @param maxRetries - Maximum number of retries. Set to 0 to disable retries. Default: 2.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 * @param telemetry - Optional telemetry configuration.
 *
 * @returns A result object that contains the generated audio data.
 */
declare function generateSpeech<MODEL extends SpeechModel = SpeechModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model, text, voice, outputFormat, instructions, speed, language, providerOptions: providerOptionsInput, maxRetries: maxRetriesArg, abortSignal, headers, telemetry, _internal: { generateCallId } }: {
  /**
   * The speech model to use.
   */
  model: MODEL;
  /**
   * The text to convert to speech.
   */
  text: string;
  /**
   * The voice to use for speech generation.
   */
  voice?: string;
  /**
   * The desired output format for the audio e.g. "mp3", "wav", etc.
   */
  outputFormat?: 'mp3' | 'wav' | (string & {});
  /**
   * Instructions for the speech generation e.g. "Speak in a slow and steady tone".
   */
  instructions?: string;
  /**
   * The speed of the speech generation.
   */
  speed?: number;
  /**
   * The language for speech generation. This should be an ISO 639-1 language code (e.g. "en", "es", "fr")
   * or "auto" for automatic language detection. Provider support varies.
   */
  language?: string;
  /**
   * Additional provider-specific options that are passed through to the provider
   * as body parameters.
   *
   * The outer record is keyed by the provider name, and the inner
   * record is keyed by the provider-specific metadata key.
   * ```ts
   * {
   * "openai": {}
   * }
   * ```
   */
  providerOptions?: OPTIONS;
  /**
   * Maximum number of retries per speech model call. Set to 0 to disable retries.
   *
   * @default 2
   */
  maxRetries?: number;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request.
   * Only applicable for HTTP-based providers.
   */
  headers?: Record<string, string>;
  /**
   * Optional telemetry configuration.
   */
  telemetry?: TelemetryOptions;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    generateCallId?: () => string;
  };
}): Promise<SpeechResult>;
/**
 * A piece of text to synthesize. Pass a stream of these (or mix them with
 * plain strings) to give parts their own voice, e.g. for dialogue.
 */
type SpeechTextPart = {
  type: 'text';
  text: string;
  /**
   * The voice that speaks this part (provider-specific, like the call's
   * `voice`). Single-voice providers reject a voice that differs from the
   * call's voice.
   */
  voice?: string;
  /**
   * Additional provider-specific options for this part.
   */
  providerOptions?: ProviderOptions;
};
type SpeechStreamPart = {
  /**
   * Audio chunk in generation order. Chunks are not necessarily
   * standalone files; concatenate them to reconstruct the audio. A chunk
   * is empty only when it carries `providerMetadata` (e.g. a turn marker).
   */
  type: 'audio';
  id?: string;
  audio: Uint8Array;
  audioFormat: SharedV4AudioFormat;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  type: 'raw';
  rawValue: unknown;
} | {
  type: 'error';
  error: unknown;
};
type SpeechStreamUsage = Experimental_SpeechModelV4StreamUsage;
interface StreamSpeechResult {
  /**
   * Usage information reported for the call, if available.
   */
  readonly usage: PromiseLike<SpeechStreamUsage>;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: PromiseLike<Array<Warning>>;
  /**
   * Response metadata.
   */
  readonly responses: PromiseLike<Array<SpeechModelResponseMetadata>>;
  /**
   * Additional provider-specific metadata.
   */
  readonly providerMetadata: PromiseLike<Record<string, JSONObject>>;
  /**
   * Stream of audio bytes in generation order.
   *
   * `audioStream` and `fullStream` share one live stream: only one of them
   * can be accessed, and only once. Access it before any result promise;
   * accessing a result promise first consumes the stream internally.
   */
  readonly audioStream: AsyncIterableStream<Uint8Array>;
  /**
   * Full stream of speech parts (audio, raw, and error parts).
   *
   * `audioStream` and `fullStream` share one live stream: only one of them
   * can be accessed, and only once. Access it before any result promise;
   * accessing a result promise first consumes the stream internally.
   */
  readonly fullStream: AsyncIterableStream<SpeechStreamPart>;
}
/**
 * Streams speech audio using a speech model.
 *
 * @param model - The speech model to use. It must support streaming speech.
 * @param text - The text to convert to speech: a complete string, or a stream of text deltas
 * (e.g. the text stream of `streamText`) or text parts that is synthesized as it arrives.
 * A text part can set its own `voice` on providers that support several voices per stream.
 * @param voice - The voice to use for speech generation.
 * @param outputFormat - The format of the output audio chunks, e.g. `{ type: 'audio/pcm', rate: 24000 }`.
 * @param instructions - Instructions for the speech generation e.g. "Speak in a slow and steady tone".
 * @param speed - The speed of the speech generation.
 * @param language - The language for speech generation (ISO 639-1 code e.g. "en", "es", "fr") or "auto" for automatic detection.
 * @param providerOptions - Additional provider-specific options.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP/WebSocket headers to send when supported by the provider.
 * @param includeRawChunks - When true, raw provider chunks are included in `fullStream`.
 * @param onError - Called for each provider error part; defaults to `console.error`.
 *
 * @returns A result object with the audio stream and the final usage and metadata.
 */
declare function streamSpeech<MODEL extends SpeechModel = SpeechModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model, text, voice, outputFormat, instructions, speed, language, providerOptions: providerOptionsInput, abortSignal, headers, includeRawChunks, onError, _internal: { currentDate } }: {
  /**
   * The speech model to use.
   */
  model: MODEL;
  /**
   * The text to convert to speech: a complete string, or an array, iterable,
   * or stream of text deltas and/or text parts.
   */
  text: string | Iterable<string | SpeechTextPart> | AsyncIterable<string | SpeechTextPart> | ReadableStream<string | SpeechTextPart>;
  /**
   * The voice to use for speech generation.
   */
  voice?: string;
  /**
   * The desired format of the output audio chunks, e.g.
   * `{ type: 'audio/pcm', rate: 24000 }` or `{ type: 'audio/mpeg' }`.
   * Supported formats are provider-specific.
   */
  outputFormat?: SharedV4AudioFormat;
  /**
   * Instructions for the speech generation e.g. "Speak in a slow and steady tone".
   */
  instructions?: string;
  /**
   * The speed of the speech generation.
   */
  speed?: number;
  /**
   * The language for speech generation. This should be an ISO 639-1 language code (e.g. "en", "es", "fr")
   * or "auto" for automatic language detection. Provider support varies.
   */
  language?: string;
  /**
   * Additional provider-specific options.
   */
  providerOptions?: OPTIONS;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request, if supported by the provider.
   */
  headers?: Record<string, string>;
  /**
   * When true, providers should include raw provider chunks in the stream.
   */
  includeRawChunks?: boolean;
  /**
   * Called for each error part the provider reports. Error parts are not
   * fatal: `fullStream` includes them and `audioStream` skips them. The
   * callback is not awaited, and errors it throws are ignored.
   * Defaults to logging the error with `console.error`.
   */
  onError?: (event: {
    error: unknown;
  }) => void | PromiseLike<void>;
  /**
   * Internal test hooks.
   */
  _internal?: {
    currentDate?: () => Date;
  };
}): StreamSpeechResult;
/**
 * @deprecated Use `generateSpeech` instead.
 */
declare const experimental_generateSpeech: typeof generateSpeech;
/**
 * @deprecated Use `SpeechResult` instead.
 */
type Experimental_SpeechResult = SpeechResult;
/**
 * The result of an `experimental_generateVideo` call.
 * Contains the generated video and additional information.
 */
interface GenerateVideoResult {
  /**
   * The first video available to the SDK.
   *
   * @throws {NoVideoGeneratedError} When all videos were delivered directly
   * to caller-managed storage. Use `uploadedVideos` to handle upload-only results.
   */
  readonly video: GeneratedFile;
  /**
   * All videos available to the SDK, excluding videos uploaded by the provider.
   */
  readonly videos: Array<GeneratedFile>;
  /**
   * Number of videos delivered directly to caller-managed storage.
   * These videos are not downloaded and are not included in `videos`.
   */
  readonly uploadedVideos: number;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: Array<Warning>;
  /**
   * Response metadata from the provider.
   * May contain multiple responses if multiple calls were made.
   */
  readonly responses: Array<VideoModelResponseMetadata>;
  /**
   * Provider-specific metadata passed through from the provider.
   */
  readonly providerMetadata: VideoModelProviderMetadata;
}
type GenerateVideoPrompt = string | {
  image: DataContent;
  text?: string;
};
/**
 * Polling configuration for models that support the asynchronous
 * start/status flow.
 *
 * When used with `webhook`, `timeoutMs` also limits how long the SDK waits for
 * the webhook notification. If the model does not support webhooks, these
 * options configure the automatic polling fallback.
 */
type GenerateVideoPollOptions = {
  /**
   * Interval between status checks in milliseconds.
   *
   * @default 5000
   */
  intervalMs?: number;
  /**
   * Maximum time to wait for completion in milliseconds.
   *
   * @default 600000 (10 minutes)
   */
  timeoutMs?: number;
  /**
   * Custom delay implementation for polling intervals and webhook timeouts.
   * This can be used with durable workflow sleep functions.
   *
   * @default the built-in timer-based delay
   */
  delay?: (delayInMs: number, options?: {
    abortSignal?: AbortSignal;
  }) => PromiseLike<void>;
};
/**
 * Webhook factory for models that support the asynchronous start/status flow.
 *
 * The factory should return a URL for the provider to send notifications to,
 * and a `received` promise that resolves when the notification arrives.
 */
type GenerateVideoWebhookFactory = () => PromiseLike<{
  url: string;
  received: PromiseLike<Experimental_VideoModelV4OperationWebhook>;
}>;
declare function experimental_generateVideo<MODEL extends VideoModel = VideoModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model: modelArg, prompt: promptArg, n, maxVideosPerCall, aspectRatio, resolution, duration, fps, seed, frameImages, inputReferences, generateAudio, providerOptions: providerOptionsInput, maxRetries: maxRetriesArg, abortSignal, headers, download: downloadFn, poll, webhook }: {
  /**
   * The video model to use.
   */
  model: MODEL;
  /**
   * The prompt that should be used to generate the video.
   */
  prompt: GenerateVideoPrompt;
  /**
   * Number of videos to generate.
   */
  n?: number;
  /**
   * Maximum number of videos per API call. If not provided, the model's default will be used.
   */
  maxVideosPerCall?: number;
  /**
   * Aspect ratio of the videos to generate. Must have the format
   * `{width}:{height}`, or `'adaptive'` to inherit the ratio from the input media.
   */
  aspectRatio?: `${number}:${number}` | 'adaptive';
  /**
   * Resolution of the videos to generate. Must have the format `{width}x${height}`.
   */
  resolution?: `${number}x${number}`;
  /**
   * Duration of the video in seconds.
   */
  duration?: number;
  /**
   * Frames per second for the video.
   */
  fps?: number;
  /**
   * Seed for the video generation.
   */
  seed?: number;
  /**
   * Role-tagged image inputs for image-to-video and first-last-frame generation.
   */
  frameImages?: Array<{
    /**
     * The image for this frame.
     */
    image: DataContent;
    /**
     * Which frame this image represents.
     */
    frameType: Experimental_VideoModelV4FrameType;
  }>;
  /**
   * Reference inputs for reference-to-video generation.
   *
   * Each entry may be a plain image/video ({@link DataContent}), or an object
   * form that carries an explicit `mediaType`.
   */
  inputReferences?: Array<DataContent | {
    /**
     * The reference image or video.
     */
    data: DataContent;
    /**
     * The media type of the reference (e.g. 'image/png',
     * 'video/mp4').
     */
    mediaType?: string;
  }>;
  /**
   * Whether the model should generate audio alongside the video.
   */
  generateAudio?: boolean;
  /**
   * Additional provider-specific options that are passed through to the provider
   * as body parameters.
   */
  providerOptions?: OPTIONS;
  /**
   * Maximum number of retries per video model call. Set to 0 to disable retries.
   *
   * @default 2
   */
  maxRetries?: number;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request.
   * Only applicable for HTTP-based providers.
   */
  headers?: Record<string, string>;
  /**
   * Custom download function for fetching videos from URLs.
   * Use `createDownload()` from `ai` to create a download function with custom size limits.
   *
   * @default createDownload() (2 GiB limit)
   */
  download?: (options: {
    url: URL;
    abortSignal?: AbortSignal;
  }) => Promise<{
    data: Uint8Array;
    mediaType: string | undefined;
  }>;
  /**
   * Polling configuration for models that support the asynchronous
   * start/status flow. When provided and the model implements `doStart`
   * and `doStatus`, the SDK will orchestrate polling automatically.
   *
   * This option can be combined with `webhook`: `timeoutMs` limits the webhook
   * wait, and the polling settings apply if the model does not support
   * webhooks.
   */
  poll?: GenerateVideoPollOptions;
  /**
   * Webhook factory for models that support the asynchronous
   * start/status flow. When provided and the model implements `doStart`
   * and `doStatus`, the SDK will use webhooks instead of polling.
   *
   * The factory should return a URL for the provider to send notifications to,
   * and a `received` promise that resolves when the notification arrives.
   * `poll` can also be provided to configure the webhook timeout and polling
   * fallback.
   */
  webhook?: GenerateVideoWebhookFactory;
}): Promise<GenerateVideoResult>;
/**
 * The result of an `experimental_startVideo` call.
 */
interface StartVideoResult {
  /**
   * JSON-serializable opaque reference to the started generation.
   * Persist it and pass it to `experimental_getVideoStatus` to retrieve the
   * status and result later — from any process.
   */
  readonly operation: JSONValue;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: Array<Warning>;
  /**
   * Provider-specific metadata passed through from the provider.
   * Carries the provider's own job identifiers (e.g. the AI Gateway's
   * `providerMetadata.gateway.asyncJob.jobId` and, when `webhookUrl` was
   * given, its `webhookSigningSecret`).
   */
  readonly providerMetadata?: VideoModelProviderMetadata;
  /**
   * Response metadata from the provider.
   */
  readonly response: VideoModelResponseMetadata;
}
/**
 * Starts an asynchronous video generation and returns immediately with an
 * opaque `operation` reference — without waiting for the video to finish.
 *
 * This is the fire-and-forget counterpart to `experimental_generateVideo`:
 * use it to fan out many jobs, to submit from a process that will not stay
 * alive, or together with `webhookUrl` so the provider notifies your endpoint
 * at the terminal state. Check the outcome with `experimental_getVideoStatus`,
 * or let your webhook receiver fetch the result.
 *
 * @param model - The video model to use. Must implement `doStart`.
 * @param prompt - The prompt that should be used to generate the video.
 * @param n - Number of videos to generate. Default: 1. Must not exceed the
 * model's `maxVideosPerCall` — fan out with multiple `startVideo` calls.
 * @param aspectRatio - Aspect ratio of the videos to generate. Must have the format `{width}:{height}`, or `'adaptive'`.
 * @param resolution - Resolution of the videos to generate. Must have the format `{width}x${height}`.
 * @param duration - Duration of the video in seconds.
 * @param fps - Frames per second for the video.
 * @param seed - Seed for the video generation.
 * @param frameImages - Role-tagged image inputs for image-to-video and first-last-frame generation.
 * @param inputReferences - Reference image or video inputs for reference-to-video generation.
 * @param generateAudio - Whether the model should generate audio alongside the video.
 * @param providerOptions - Additional provider-specific options that are passed through to the provider
 * as body parameters.
 * @param maxRetries - Maximum number of retries for the start call. Set to 0 to disable retries. Default: 2.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 * @param webhookUrl - A URL the provider should notify when the generation
 * reaches a terminal state.
 *
 * @returns A result object that contains the opaque `operation` reference,
 * warnings, provider metadata (including the provider's job id), and response
 * metadata.
 */
declare function experimental_startVideo<MODEL extends VideoModel = VideoModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model: modelArg, prompt: promptArg, n, maxVideosPerCall, aspectRatio, resolution, duration, fps, seed, frameImages, inputReferences, generateAudio, providerOptions: providerOptionsInput, maxRetries: maxRetriesArg, abortSignal, headers, webhookUrl }: {
  model: MODEL;
  prompt: GenerateVideoPrompt;
  n?: number;
  maxVideosPerCall?: number;
  aspectRatio?: `${number}:${number}` | 'adaptive';
  resolution?: `${number}x${number}`;
  duration?: number;
  fps?: number;
  seed?: number;
  frameImages?: Array<{
    image: DataContent;
    frameType: Experimental_VideoModelV4FrameType;
  }>;
  inputReferences?: Array<DataContent | {
    data: DataContent;
    mediaType?: string;
  }>;
  generateAudio?: boolean;
  providerOptions?: OPTIONS;
  maxRetries?: number;
  abortSignal?: AbortSignal;
  headers?: Record<string, string>;
  webhookUrl?: string;
}): Promise<StartVideoResult>;
/**
 * The result of an `experimental_getVideoStatus` call: the spec-level status
 * payload, discriminated by `status` (`pending` | `completed` | `error`).
 */
type GetVideoStatusResult = Experimental_VideoModelV4OperationStatusResult;
/**
 * Checks the status of an asynchronous video generation started with
 * `experimental_startVideo`.
 *
 * A single check — no polling loop. Poll by calling this on your own
 * schedule, or skip polling entirely when the start used `webhookUrl` and
 * your receiver fetches the result after the terminal notification arrives.
 *
 * @param model - The video model the operation was started on.
 * @param operation - The opaque reference returned by `experimental_startVideo`.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param maxRetries - Maximum number of retries for the status call. Set to 0 to disable retries. Default: 2.
 */
declare function experimental_getVideoStatus(modelArg: VideoModel, { operation, headers, abortSignal, maxRetries: maxRetriesArg }: {
  operation: JSONValue;
  headers?: Record<string, string>;
  abortSignal?: AbortSignal;
  maxRetries?: number;
}): Promise<GetVideoStatusResult>;
/**
 * Classification of an atomic exchange group returned by `groupMessageExchanges`.
 */
type MessageExchangeKind = 'system' | 'custom' | 'user' | 'assistant' | 'tool-exchange';
/**
 * An atomic unit of messages that should not be split apart when slicing or
 * compacting conversation history.
 */
interface MessageExchange<M extends ModelMessage = ModelMessage> {
  kind: MessageExchangeKind;
  messages: M[];
  /** Inclusive start index in the original message array. */
  startIndex: number;
  /** Exclusive end index in the original message array. */
  endIndex: number;
}
/**
 * Groups `messages` into atomic exchanges so callers never split an assistant
 * tool call or approval request away from its corresponding tool results or
 * approval responses.
 *
 * The grouping is lossless: `groupMessageExchanges(messages).flatMap(e => e.messages)`
 * contains the exact input messages in their original order.
 */
declare function groupMessageExchanges<M extends ModelMessage = ModelMessage>(messages: readonly M[]): MessageExchange<M>[];
/**
 * Options for `splitMessages`.
 */
type SplitMessagesOptions<M extends ModelMessage = ModelMessage> = {
  /**
   * The conversation messages to partition.
   */
  messages: readonly M[];
  /**
   * When `true` (default), keeps the current in-progress user turn (starting at
   * the last non-summary user message through the end of history) intact in
   * `recent`, even if it exceeds `keepRecentExchanges` or `maxRecentTokens`.
   *
   * @default true
   */
  keepCurrentTurn?: boolean;
} & ({
  /**
   * Number of trailing atomic exchanges to retain in `recent`.
   */
  keepRecentExchanges: number;
  maxRecentTokens?: never;
  countTokens?: never;
} | {
  /**
   * Maximum token budget for `recent` exchanges, measured with `countTokens`.
   */
  maxRecentTokens: number;
  /**
   * Deterministic token counter for a message slice.
   */
  countTokens: (messages: readonly M[]) => number;
  /**
   * Optional upper bound on how many trailing exchanges to retain within
   * `maxRecentTokens`.
   */
  keepRecentExchanges?: number;
});
/**
 * Lossless partition of a message list along atomic exchange boundaries.
 *
 * `[...system, ...custom, ...older, ...recent]` preserves the exact input
 * message order and references.
 */
interface SplitMessagesResult<M extends ModelMessage = ModelMessage> {
  /**
   * Leading `system` messages at the start of `messages`.
   */
  system: M[];
  /**
   * Leading assistant messages containing only `custom` parts (e.g. OpenAI or
   * Anthropic native compaction items) that must remain ahead of any text
   * summary.
   */
  custom: M[];
  /**
   * Older conversation messages safe to summarize, prune, or drop.
   */
  older: M[];
  /**
   * Recent conversation messages kept verbatim along atomic exchange boundaries.
   */
  recent: M[];
}
/**
 * Splits `messages` into `{ system, custom, older, recent }` without breaking
 * tool-call/tool-result or approval exchanges.
 */
declare function splitMessages<M extends ModelMessage = ModelMessage>(options: SplitMessagesOptions<M>): SplitMessagesResult<M>;
/**
 * Context passed to the `mapToolResults` transform callback for each
 * `tool-result` part.
 */
interface MapToolResultContext {
  /** The tool name from the `tool-result` part. */
  toolName: string;
  /** The tool call ID from the `tool-result` part. */
  toolCallId: string;
  /** The current tool result output payload. */
  output: ToolResultOutput;
  /** Whether the `tool-result` lives in a client `tool` message or provider-executed `assistant` message. */
  role: 'tool' | 'assistant';
  /** Index of the message in the input `messages` array. */
  messageIndex: number;
  /** Index of the part inside `message.content`. */
  partIndex: number;
  /**
   * Distance from the most recent exchange containing a `tool-result`:
   * `0` for the latest tool-result exchange, `1` for the one before it, etc.
   */
  exchangesFromEnd: number;
}
/**
 * Transforms `tool-result` outputs in `messages` without deleting tool
 * exchanges — useful for truncating oversized outputs or swapping them for
 * external storage references.
 *
 * Returning `undefined` from `transform` leaves that part untouched. Messages
 * with no modified parts are returned by their original reference.
 */
declare function mapToolResults<M extends ModelMessage = ModelMessage>(messages: readonly M[], transform: (context: MapToolResultContext) => ToolResultOutput | undefined | void): M[];
/**
 * Marks any model message as a compaction summary by setting `summary: true`
 * on the message.
 *
 * `summary` is never forwarded to model providers or AI Gateway. Preserves the
 * input message type and all custom fields (such as Eve's `kind`) as well as
 * existing `providerOptions`.
 */
declare function markSummaryMessage<M extends ModelMessage>(message: M): M extends ModelMessage ? Omit<M, 'summary'> & {
  summary: true;
} : never;
/**
 * Creates a `user` model message marked as a compaction summary.
 */
declare function createSummaryMessage(content: UserModelMessage['content']): UserModelMessage;
/**
 * Returns `true` when `message` has `summary === true` (for example, via
 * `markSummaryMessage` or `createSummaryMessage`).
 */
declare function isSummaryMessage(message: ModelMessage): boolean;
/**
 * Result of extracting summary messages from a message list.
 */
interface ExtractSummaryResult<M extends ModelMessage = ModelMessage> {
  /**
   * The most recent marked summary message found, or `undefined` if none exist.
   */
  summary: M | undefined;
  /**
   * The index of `summary` in the input array, or `-1` if none exist.
   */
  summaryIndex: number;
  /**
   * All messages excluding any marked summary messages, preserving order.
   */
  messages: M[];
}
/**
 * Extracts marked summary messages from `messages` so a compaction strategy can
 * fold the previous summary into an updated summary in place.
 */
declare function extractSummary<M extends ModelMessage = ModelMessage>(messages: readonly M[]): ExtractSummaryResult<M>;
/**
 * Actual provider-reported token consumption for a single model request.
 */
interface TokenUsageRecord {
  /** Provider-reported input tokens for this request. */
  inputTokens: number;
  /** Provider-reported output tokens for this request. */
  outputTokens: number;
  /** Provider-reported total tokens (`inputTokens + outputTokens`). */
  totalTokens: number;
  /** Cached input tokens read, when reported by the provider. */
  cachedInputTokens?: number;
  /** Cache write input tokens, when reported by the provider. */
  cacheWriteTokens?: number;
  /** Reasoning output tokens, when reported by the provider. */
  reasoningTokens?: number;
  /** Step number when recorded from `onStepEnd`, or caller-supplied step index. */
  stepNumber?: number;
  /** Optional caller-supplied label (e.g. `'compaction'` or `'step'`). */
  label?: string;
}
/**
 * Cumulative provider-reported token consumption across all recorded requests.
 */
interface TokenUsageTotals {
  readonly inputTokens: number;
  readonly outputTokens: number;
  readonly totalTokens: number;
  readonly cachedInputTokens: number;
  readonly cacheWriteTokens: number;
  readonly reasoningTokens: number;
}
/**
 * Serializable snapshot of recorded token usage for persisting across turns or
 * durable workflows.
 */
interface TokenUsageSnapshot {
  records: TokenUsageRecord[];
}
/**
 * Options for `tokenUsage()`.
 */
interface TokenUsageOptions {
  /**
   * Optional snapshot previously produced by `toJSON()` to resume aggregating
   * usage across requests or durable sessions.
   */
  snapshot?: TokenUsageSnapshot;
}
/**
 * Optional metadata attached to a recorded usage entry.
 */
interface TokenUsageRecordMeta {
  stepNumber?: number;
  label?: string;
}
/**
 * Composable aggregator for actual provider-reported token usage across model
 * requests and agent steps.
 */
interface TokenUsage {
  /**
   * Records actual provider-reported usage from a completed model response.
   */
  record(usage: LanguageModelUsage, meta?: TokenUsageRecordMeta): TokenUsageRecord;
  /**
   * Bound callback assignable directly to `onStepEnd` on `generateText`,
   * `streamText`, or `ToolLoopAgent`.
   */
  onStepEnd: (event: {
    readonly usage: LanguageModelUsage;
    readonly stepNumber?: number;
  }) => void;
  /**
   * Most recently recorded request's usage, or `undefined` before the first
   * response. Useful for checking the latest context size (`usage.last?.inputTokens`).
   */
  readonly last: TokenUsageRecord | undefined;
  /**
   * All recorded per-request usage entries, in chronological order.
   */
  readonly records: readonly TokenUsageRecord[];
  /**
   * Cumulative tokens consumed across all recorded requests.
   */
  readonly totals: TokenUsageTotals;
  /**
   * Clears all recorded usage entries.
   */
  reset(): void;
  /**
   * Returns a JSON-serializable snapshot of all recorded usage entries.
   */
  toJSON(): TokenUsageSnapshot;
}
/**
 * Creates a composable token usage aggregator that stores actual
 * provider-reported input and output token consumption for each request and
 * exposes per-request `records`, the latest request (`last`), and cumulative
 * `totals`.
 */
declare function tokenUsage(options?: TokenUsageOptions): TokenUsage;
/**
 * Machine-readable codes for issues returned by `validateModelMessages`.
 */
type MessageValidationIssueCode = 'invalid-schema' | 'empty-history' | 'empty-message' | 'system-message-disallowed' | 'duplicate-tool-call' | 'orphaned-tool-result' | 'duplicate-tool-result' | 'missing-tool-result' | 'tool-name-mismatch' | 'orphaned-approval-request' | 'orphaned-approval-response' | 'duplicate-approval-response' | 'pending-tool-call-changed';
/**
 * A single validation issue discovered in a `ModelMessage[]` history.
 */
interface MessageValidationIssue {
  code: MessageValidationIssueCode;
  message: string;
  messageIndex?: number;
  partIndex?: number;
  toolCallId?: string;
  approvalId?: string;
}
/**
 * Options for `validateModelMessages`.
 */
interface ValidateModelMessagesOptions<M extends ModelMessage = ModelMessage> {
  /**
   * The message history to validate.
   */
  messages: readonly M[];
  /**
   * When supplied, verifies that:
   * - a non-empty history was not reduced to an empty array,
   * - every pending (unresolved) client tool call from `previousMessages` is
   *   preserved unchanged, and
   * - no previously completed tool call became pending again.
   */
  previousMessages?: readonly ModelMessage[];
  /**
   * Whether `system` messages are allowed inside `messages`.
   *
   * @default true
   */
  allowSystemMessages?: boolean;
  /**
   * Whether trailing unresolved client tool calls at the end of `messages` are
   * permitted (for example, when pausing for client-side tool execution or
   * human approval).
   *
   * @default true
   */
  allowTrailingPendingToolCalls?: boolean;
}
/**
 * Structured validation result returned by `validateModelMessages`.
 */
type ValidateModelMessagesResult<M extends ModelMessage = ModelMessage> = {
  valid: true;
  messages: M[];
  issues: [];
} | {
  valid: false;
  issues: [MessageValidationIssue, ...MessageValidationIssue[]];
};
/**
 * Validates that a `ModelMessage[]` history is structurally sound and obeys
 * tool-call/result pairing, approval pairing, and pending-call preservation.
 *
 * Returns a discriminated union with structured `issues` instead of throwing.
 */
declare function validateModelMessages<M extends ModelMessage = ModelMessage>(options: ValidateModelMessagesOptions<M>): ValidateModelMessagesResult<M>;
/**
 * Applies default settings for an embedding model.
 */
declare function defaultEmbeddingSettingsMiddleware({ settings }: {
  settings: Partial<{
    headers?: EmbeddingModelV4CallOptions['headers'];
    providerOptions?: EmbeddingModelV4CallOptions['providerOptions'];
  }>;
}): EmbeddingModelMiddleware;
/**
 * Applies default instructions to a language model when a call does not
 * already contain a system message.
 */
declare function defaultInstructionsMiddleware({ instructions }: {
  /**
   * Default instructions to prepend to calls that do not contain a system
   * message.
   */
  instructions: Instructions;
}): LanguageModelMiddleware;
/**
 * Applies default settings for a language model.
 */
declare function defaultSettingsMiddleware({ settings }: {
  settings: Partial<Omit<LanguageModelV4CallOptions, 'prompt' | 'abortSignal' | 'includeRawChunks'>>;
}): LanguageModelMiddleware;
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
declare function extractJsonMiddleware(options?: {
  /**
   * Custom transform function to apply to text content.
   * Receives the raw text and should return the transformed text.
   * If not provided, the default transform strips markdown code fences.
   */
  transform?: (text: string) => string;
}): LanguageModelMiddleware;
/**
 * Extracts a delimited reasoning section from the generated text and exposes it
 * as a `reasoning` property on the result.
 *
 * @param tagName - An XML tag name (without angle brackets), or literal opening
 * and closing delimiters for formats such as Gemma's thought channel.
 * @param separator - The separator to use between reasoning and text sections.
 * @param startWithReasoning - Whether to start with reasoning tokens.
 */
declare function extractReasoningMiddleware({ tagName, separator, startWithReasoning }: {
  tagName: string | {
    opening: string;
    closing: string;
  };
  separator?: string;
  startWithReasoning?: boolean;
}): LanguageModelMiddleware;
/**
 * Simulates streaming chunks with the response from a generate call.
 */
declare function simulateStreamingMiddleware(): LanguageModelMiddleware;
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
declare function addToolInputExamplesMiddleware({ prefix, format, remove }?: {
  /**
   * A prefix to prepend before the examples.
   */
  prefix?: string;
  /**
   * Optional custom formatter for each example.
   * Receives the example object and its index.
   * Default: JSON.stringify(example.input)
   */
  format?: (example: {
    input: JSONObject;
  }, index: number) => string;
  /**
   * Whether to remove the inputExamples property after adding them to the description.
   * Default: true
   */
  remove?: boolean;
}): LanguageModelMiddleware;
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
declare const wrapLanguageModel: ({ model: inputModel, middleware: middlewareArg, modelId, providerId }: {
  model: LanguageModelV2 | LanguageModelV3 | LanguageModelV4;
  middleware: LanguageModelMiddleware | LanguageModelMiddleware[];
  modelId?: string;
  providerId?: string;
}) => LanguageModelV4;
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
declare const wrapEmbeddingModel: ({ model: inputModel, middleware: middlewareArg, modelId, providerId }: {
  model: EmbeddingModelV3 | EmbeddingModelV4;
  middleware: EmbeddingModelMiddleware | EmbeddingModelMiddleware[];
  modelId?: string;
  providerId?: string;
}) => EmbeddingModelV4;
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
declare const wrapImageModel: ({ model: inputModel, middleware: middlewareArg, modelId, providerId }: {
  model: ImageModelV2 | ImageModelV3 | ImageModelV4;
  middleware: ImageModelMiddleware | ImageModelMiddleware[];
  modelId?: string;
  providerId?: string;
}) => ImageModelV4;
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
declare function wrapProvider({ provider, languageModelMiddleware, imageModelMiddleware }: {
  provider: ProviderV4 | ProviderV3 | ProviderV2;
  languageModelMiddleware: LanguageModelMiddleware | LanguageModelMiddleware[];
  imageModelMiddleware?: ImageModelMiddleware | ImageModelMiddleware[];
}): ProviderV4;
/**
 * Converts Float32 audio samples to a base64-encoded PCM16 string
 * for sending to a realtime model via input_audio_buffer.append.
 *
 * Samples are expected to be in the range [-1.0, 1.0].
 * Output is 16-bit signed integer, little-endian, base64-encoded.
 */
declare function encodeRealtimeAudio(float32Array: Float32Array): string;
/**
 * Converts a base64-encoded PCM16 string (from a realtime model's
 * audio-delta event) back to Float32 audio samples.
 *
 * Input is expected to be 16-bit signed integer, little-endian, base64-encoded.
 * Output samples are in the range [-1.0, 1.0].
 */
declare function decodeRealtimeAudio(base64Audio: string): Float32Array;
/**
 * Resamples audio from one sample rate to another using linear
 * interpolation. Suitable for voice audio.
 *
 * @param input - Float32 audio samples at the input sample rate.
 * @param inputRate - The sample rate of the input audio (e.g. 48000).
 * @param outputRate - The desired output sample rate (e.g. 24000).
 * @returns Float32 audio samples at the output sample rate.
 */
declare function resampleAudio(input: Float32Array, inputRate: number, outputRate: number): Float32Array;
type RealtimeFactory = Experimental_RealtimeFactoryV4;
type RealtimeFactoryGetTokenOptions = Experimental_RealtimeFactoryV4GetTokenOptions;
type RealtimeFactoryGetTokenResult = Experimental_RealtimeFactoryV4GetTokenResult;
type RealtimeModel = Experimental_RealtimeModelV4;
type RealtimeClientEvent = Experimental_RealtimeModelV4ClientEvent;
type RealtimeServerConnection = Experimental_RealtimeModelV4ServerConnection;
type RealtimeServerEvent = Experimental_RealtimeModelV4ServerEvent;
type RealtimeSessionConfig = Experimental_RealtimeModelV4SessionConfig;
type RealtimeSessionIntent = Experimental_RealtimeModelV4SessionIntent;
type RealtimeToolDefinition = Experimental_RealtimeModelV4ToolDefinition;
type RealtimeUsage = Experimental_RealtimeModelV4Usage;
/**
 * A WebSocket class whose constructor accepts headers, such as `WebSocket`
 * from `ws`.
 */
type RealtimeWebSocketConstructor = new (url: string, protocols?: string | string[], options?: {
  headers?: Record<string, string>;
}) => unknown;
/**
 * A server-owned realtime connection opened by `experimental_connectRealtime`.
 */
type RealtimeConnection = {
  /**
   * Normalized server events in arrival order. Iterate once. Iteration ends
   * when the socket closes and throws when it closes abnormally or a frame
   * cannot be parsed. Stopping the iteration early closes the connection.
   */
  readonly events: AsyncIterable<RealtimeServerEvent>;
  /**
   * Serializes a normalized client event with the model and sends it. Events
   * are sent in call order. Events the model serializes to `null` are skipped.
   */
  send(event: RealtimeClientEvent): Promise<void>;
  /**
   * Ends the session. Models that finalize with `session-close` receive it
   * first. Waits up to `timeoutMs` (default 15 seconds), including queued sends.
   * The first close call sets the deadline. On failure or timeout,
   * requests socket closure and reports the error via events.
   */
  close(options?: {
    timeoutMs?: number;
  }): Promise<void>;
};
/**
 * Opens a server-owned WebSocket connection to a realtime model and returns a
 * connection that sends normalized client events and yields normalized server
 * events. The model's server credentials stay on the server.
 *
 * Resolves once the socket is open and, unless `sessionConfig` is false, the
 * model's startup event has been sent.
 */
declare function connectRealtime({ model, sessionConfig, intent, webSocket, abortSignal }: {
  /** A realtime model that supports server-owned WebSocket connections. */
  model: RealtimeModel;
  /**
   * Sent as the model's startup event (`session-update` or `session-start`)
   * right after the socket opens. Defaults to `{}`. Set to `false` to send
   * the startup event yourself.
   */
  sessionConfig?: RealtimeSessionConfig | false;
  /** Session intent passed to the model. Defaults to the model's default. */
  intent?: RealtimeSessionIntent;
  /**
   * WebSocket implementation. Provider credentials are sent as headers, which
   * the global `WebSocket` of browsers and Node.js does not support; pass a
   * header-capable implementation such as `WebSocket` from `ws`.
   */
  webSocket?: RealtimeWebSocketConstructor;
  /** Rejects while connecting or errors the event iterator after opening. */
  abortSignal?: AbortSignal;
}): Promise<RealtimeConnection>;
declare function getRealtimeToolDefinitions<TOOLS extends ToolSet$1>({ tools, toolsContext }: {
  tools: TOOLS;
  toolsContext?: InferToolSetContext<TOOLS>;
}): Promise<RealtimeToolDefinition[]>;
type RealtimeSessionState = {
  delegationMode?: 'client' | 'provider';
  sessionId?: string;
  transcripts: Extract<RealtimeServerEvent, {
    type: 'transcript-fragment';
  }>[];
  delegations: Extract<RealtimeServerEvent, {
    type: 'delegation-created';
  }>[];
  usage?: {
    seconds: number;
  };
  finalization: 'pending' | 'confirmed' | 'unconfirmed';
  terminationReason?: string;
  isInputMuted: boolean;
};
type RealtimeStatus = 'disconnected' | 'connecting' | 'connected' | 'closing' | 'error';
interface RealtimeState {
  status: RealtimeStatus;
  messages: UIMessage[];
  events: RealtimeServerEvent[];
  isCapturing: boolean;
  isPlaying: boolean;
  session?: RealtimeSessionState;
}
type RealtimeSessionOptions = {
  model: RealtimeModel;
  /** Application endpoints for token, SDP, provider-managed, or relay connections. */
  api: {
    token: string;
    session?: never;
    websocket?: never;
    protocols?: never;
    provider?: never;
  } | {
    session: string;
    token?: never;
    websocket?: never;
    protocols?: never;
    provider?: never;
  } | {
    provider: string;
    token?: never;
    session?: never;
    websocket?: never;
    protocols?: never;
  } | {
    websocket: string;
    protocols?: string[];
    token?: never;
    session?: never;
    provider?: never;
  };
  sessionConfig?: Partial<RealtimeSessionConfig>;
  sampleRate?: number;
  maxEvents?: number;
  /** Maximum time to establish transport and receive readiness. Default: 30s. */
  startupTimeoutMs?: number;
  /** Maximum wait for final usage after close(). Default: 15s. */
  closeTimeoutMs?: number;
  /** WebRTC peer disconnect recovery grace period. Default: 5s. */
  rtcDisconnectTimeoutMs?: number;
  /** Continuous PCM only: pause at this budget until resumePlayback(). Default: 2s. */
  maxPlaybackBufferSeconds?: number;
  onToolCall?: (args: {
    toolCall: {
      toolCallId: string;
      toolName: string;
      args: unknown;
    };
  }) => Promise<unknown> | unknown | undefined;
  onEvent?: (event: RealtimeServerEvent) => void;
  onError?: (error: Error) => void;
};
declare abstract class AbstractRealtimeSession {
  private readonly options;
  protected state: RealtimeState;
  protected maxEvents: number;
  onToolCall: RealtimeSessionOptions['onToolCall'];
  onEvent: RealtimeSessionOptions['onEvent'];
  onError: RealtimeSessionOptions['onError'];
  private reducer;
  private readonly sessionLifecycle;
  private readonly continuous;
  private attempt?;
  private commands?;
  private publication;
  private transport?;
  private audio?;
  private pcm?;
  private rtc?;
  private providerTransport?;
  private suppliedStream?;
  private captureGeneration;
  private captureRequested;
  private readonly toolCallsInResponse;
  private readonly submittedToolOutputs;
  private responseToolCallsClosed;
  protected abstract setState<K extends keyof RealtimeState>(key: K, value: RealtimeState[K]): void;
  constructor(options: RealtimeSessionOptions);
  private validateConnection;
  connect(): Promise<void>;
  connect(options: {
    stream?: MediaStream;
    capture?: boolean;
  }): Promise<void>;
  /** Fetches the application's token setup; undefined when the attempt ended. */
  private fetchRealtimeSetup;
  private fail;
  private drainAttempt;
  private finishAttempt;
  private closeFailed;
  disconnect(): void;
  /** Wait for provider cleanup or supported session-close finalization. */
  close(options?: {
    eventId?: string;
  }): Promise<void>;
  private sendTransport;
  sendEvent(event: RealtimeClientEvent): Promise<void>;
  sendTextMessage(text: string): void;
  sendAudio(audio: string): void;
  commitAudio(): void;
  clearAudioBuffer(): void;
  requestResponse(options?: {
    modalities?: string[];
  }): void;
  cancelResponse(): void;
  private sendAutomaticAudio;
  addToolOutput(callId: string, result: unknown): void;
  private maybeRequestToolResponse;
  startAudioCapture(stream: MediaStream): void;
  resumeAudioCapture(): Promise<void>;
  stopAudioCapture(): void;
  stopPlayback(): void;
  resumePlayback(): Promise<void>;
  dispose(): void;
  private ensureAudio;
  private applyState;
  private executeTool;
  private handleServerEvent;
  private handleReducerEffect;
  private reportError;
  private notifyEvent;
}
/**
 * Response shape for the realtime setup/token endpoint.
 * The client uses this to establish a WebSocket connection and
 * configure the session with tool definitions.
 */
type RealtimeSetupResponse = {
  token: string;
  url: string;
  expiresAt?: number;
  tools?: RealtimeToolDefinition[];
};
/**
 * If `text` is exactly the wide `string` type, there are no string literals to
 * preserve, so this resolves to `never`.
 *
 * If `text` is a string literal or a union of string literals, this resolves
 * to that literal union unchanged.
 *
 * This is used when building template-literal model identifiers (for example
 * `"provider:modelId"`) so that editors can suggest concrete `modelId` values
 * when the underlying method parameter is narrowed, while falling back to a
 * generic `"provider:${string}"` style overload when the parameter is only
 * typed as `string`.
 */
type ExtractLiteralUnion<text> = text extends string ? string extends text ? never : text : never;
type ProviderVideoModelIdentifier<PROVIDER> = PROVIDER extends {
  videoModel: (...args: infer ARGS) => unknown;
} ? ExtractLiteralUnion<ARGS[0]> : never;
type ProviderDecisionModelIdentifier<PROVIDER> = PROVIDER extends {
  decisionModel: (...args: infer ARGS) => unknown;
} ? ExtractLiteralUnion<ARGS[0]> : PROVIDER extends {
  evaluationModel: (...args: infer ARGS) => unknown;
} ? ExtractLiteralUnion<ARGS[0]> : never;
type ProviderExtractionModelIdentifier<PROVIDER> = PROVIDER extends {
  extractionModel: (...args: infer ARGS) => unknown;
} ? ExtractLiteralUnion<ARGS[0]> : never;
type ExtractionProviderRegistry<PROVIDERS extends Record<string, ProviderV4 | ProviderV3> = Record<string, ProviderV4 | ProviderV3>, SEPARATOR extends string = ':'> = DecisionProviderRegistry<PROVIDERS, SEPARATOR> & {
  extractionModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ProviderExtractionModelIdentifier<PROVIDERS[KEY]>}` : never): Experimental_ExtractionModelV4;
  extractionModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): Experimental_ExtractionModelV4;
};
/** Registry with experimental decision access, separate from the stable interface. */
type DecisionProviderRegistry<PROVIDERS extends Record<string, ProviderV4 | ProviderV3> = Record<string, ProviderV4 | ProviderV3>, SEPARATOR extends string = ':'> = ProviderRegistryProvider<PROVIDERS, SEPARATOR> & {
  decisionModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ProviderDecisionModelIdentifier<PROVIDERS[KEY]>}` : never): Experimental_DecisionModelV4;
  decisionModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): Experimental_DecisionModelV4;
  /** @deprecated Use `decisionModel` instead. */
  evaluationModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ProviderDecisionModelIdentifier<PROVIDERS[KEY]>}` : never): Experimental_DecisionModelV4 & {
    doEvaluate: Experimental_DecisionModelV4['doDecide'];
  };
  /** @deprecated Use `decisionModel` instead. */
  evaluationModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): Experimental_DecisionModelV4 & {
    doEvaluate: Experimental_DecisionModelV4['doDecide'];
  };
};
interface ProviderRegistryProvider<PROVIDERS extends Record<string, ProviderV4 | ProviderV3> = Record<string, ProviderV4 | ProviderV3>, SEPARATOR extends string = ':'> {
  languageModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ExtractLiteralUnion<Parameters<NonNullable<PROVIDERS[KEY]['languageModel']>>[0]>}` : never): LanguageModelV4;
  languageModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): LanguageModelV4;
  embeddingModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ExtractLiteralUnion<Parameters<NonNullable<PROVIDERS[KEY]['embeddingModel']>>[0]>}` : never): EmbeddingModelV4;
  embeddingModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): EmbeddingModelV4;
  imageModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ExtractLiteralUnion<Parameters<NonNullable<PROVIDERS[KEY]['imageModel']>>[0]>}` : never): ImageModelV4;
  imageModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): ImageModelV4;
  transcriptionModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ExtractLiteralUnion<Parameters<NonNullable<PROVIDERS[KEY]['transcriptionModel']>>[0]>}` : never): TranscriptionModelV4;
  transcriptionModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): TranscriptionModelV4;
  speechModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ExtractLiteralUnion<Parameters<NonNullable<PROVIDERS[KEY]['speechModel']>>[0]>}` : never): SpeechModelV4;
  speechModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): SpeechModelV4;
  rerankingModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ExtractLiteralUnion<Parameters<NonNullable<PROVIDERS[KEY]['rerankingModel']>>[0]>}` : never): RerankingModelV4;
  rerankingModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): RerankingModelV4;
  videoModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${ProviderVideoModelIdentifier<PROVIDERS[KEY]>}` : never): Experimental_VideoModelV4;
  videoModel<KEY extends keyof PROVIDERS>(id: KEY extends string ? `${KEY & string}${SEPARATOR}${string}` : never): Experimental_VideoModelV4;
  files<KEY extends keyof PROVIDERS>(id: KEY extends string ? KEY & string : never): FilesV4;
  skills<KEY extends keyof PROVIDERS>(id: KEY extends string ? KEY & string : never): SkillsV4;
}
/**
 * Creates a registry for the given providers with optional middleware functionality.
 * This function allows you to register multiple providers and optionally apply middleware
 * to all language models from the registry, enabling you to transform parameters, wrap generate
 * operations, and wrap stream operations for every language model accessed through the registry.
 *
 * @param providers - A record of provider instances to be registered in the registry.
 * @param options - Configuration options for the provider registry.
 * @param options.separator - The separator used between provider ID and model ID in the combined identifier. Defaults to ':'.
 * @param options.languageModelMiddleware - Optional middleware to be applied to all language models from the registry. When multiple middlewares are provided, the first middleware will transform the input first, and the last middleware will be wrapped directly around the model.
 * @param options.imageModelMiddleware - Optional middleware to be applied to all image models from the registry. When multiple middlewares are provided, the first middleware will transform the input first, and the last middleware will be wrapped directly around the model.
 * @returns A new ProviderRegistryProvider instance that provides access to all registered providers with optional middleware applied to language and image models.
 */
declare function createProviderRegistry<PROVIDERS extends Record<string, ProviderV4 | ProviderV3>, SEPARATOR extends string = ':'>(providers: PROVIDERS, { separator, languageModelMiddleware, imageModelMiddleware }?: {
  separator?: SEPARATOR;
  languageModelMiddleware?: LanguageModelMiddleware | LanguageModelMiddleware[];
  imageModelMiddleware?: ImageModelMiddleware | ImageModelMiddleware[];
}): ExtractionProviderRegistry<PROVIDERS, SEPARATOR>;
/**
 * @deprecated Use `createProviderRegistry` instead.
 */
declare const experimental_createProviderRegistry: typeof createProviderRegistry;
/**
 * Creates a custom provider with specified language models, text embedding models, image models, transcription models, speech models, file APIs, skill APIs, and an optional fallback provider.
 *
 * @param {Object} options - The options for creating the custom provider.
 * @param {Record<string, LanguageModel>} [options.languageModels] - A record of language models, where keys are model IDs and values are language model instances.
 * @param {Record<string, EmbeddingModel>} [options.embeddingModels] - A record of text embedding models, where keys are model IDs and values are embedding model instances.
 * @param {Record<string, ImageModel>} [options.imageModels] - A record of image models, where keys are model IDs and values are image model instances.
 * @param {Record<string, TranscriptionModel>} [options.transcriptionModels] - A record of transcription models, where keys are model IDs and values are transcription model instances.
 * @param {Record<string, SpeechModel>} [options.speechModels] - A record of speech models, where keys are model IDs and values are speech model instances.
 * @param {Record<string, RerankingModel>} [options.rerankingModels] - A record of reranking models, where keys are model IDs and values are reranking model instances.
 * @param {Record<string, VideoModel>} [options.videoModels] - A record of video models, where keys are model IDs and values are video model instances.
 * @param {Record<string, DecisionModel>} [options.decisionModels] - Experimental decision models or default-provider model IDs, keyed by alias.
 * @param {Record<string, ExtractionModel>} [options.extractionModels] - Experimental extraction models or default-provider model IDs, keyed by alias.
 * @param {FilesV4} [options.files] - A files interface for uploading files.
 * @param {SkillsV4} [options.skills] - A skills interface for uploading skills.
 * @param {ProviderV2 | ProviderV3 | ProviderV4} [options.fallbackProvider] - An optional fallback provider to use when a requested model is not found in the custom provider.
 * @returns {ProviderV4} A ProviderV4 object with languageModel, embeddingModel, imageModel, transcriptionModel, speechModel, rerankingModel, and videoModel methods.
 *
 * @throws {NoSuchModelError} Throws when a requested model is not found and no fallback provider is available.
 */
declare function customProvider<LANGUAGE_MODELS extends Record<string, LanguageModel>, EMBEDDING_MODELS extends Record<string, EmbeddingModel>, IMAGE_MODELS extends Record<string, ImageModel>, TRANSCRIPTION_MODELS extends Record<string, TranscriptionModel>, SPEECH_MODELS extends Record<string, SpeechModel>, RERANKING_MODELS extends Record<string, RerankingModel>, VIDEO_MODELS extends Record<string, VideoModel>, FILES extends FilesV4 | undefined = undefined, SKILLS extends SkillsV4 | undefined = undefined, FALLBACK extends ProviderV2 | ProviderV3 | ProviderV4 | undefined = undefined, DECISION_MODELS extends Record<string, DecisionModel> = Record<string, DecisionModel>, EXTRACTION_MODELS extends Record<string, ExtractionModel> = Record<string, ExtractionModel>>({ languageModels, embeddingModels, imageModels, transcriptionModels, speechModels, rerankingModels, videoModels, decisionModels: decisionModelsArg, evaluationModels, extractionModels, files, skills, fallbackProvider: fallbackProviderArg }: {
  languageModels?: LANGUAGE_MODELS;
  embeddingModels?: EMBEDDING_MODELS;
  imageModels?: IMAGE_MODELS;
  transcriptionModels?: TRANSCRIPTION_MODELS;
  speechModels?: SPEECH_MODELS;
  rerankingModels?: RERANKING_MODELS;
  videoModels?: VIDEO_MODELS;
  decisionModels?: DECISION_MODELS;
  /** @deprecated Use `decisionModels` instead. When both are set, `decisionModels` takes precedence. */
  evaluationModels?: DECISION_MODELS;
  extractionModels?: EXTRACTION_MODELS;
  files?: FILES;
  skills?: SKILLS;
  fallbackProvider?: FALLBACK;
}): ProviderV4 & {
  languageModel(modelId: ExtractModelId<LANGUAGE_MODELS>): LanguageModelV4;
  embeddingModel(modelId: ExtractModelId<EMBEDDING_MODELS>): EmbeddingModelV4;
  imageModel(modelId: ExtractModelId<IMAGE_MODELS>): ImageModelV4;
  transcriptionModel(modelId: ExtractModelId<TRANSCRIPTION_MODELS>): TranscriptionModelV4;
  rerankingModel(modelId: ExtractModelId<RERANKING_MODELS>): RerankingModelV4;
  speechModel(modelId: ExtractModelId<SPEECH_MODELS>): SpeechModelV4;
  videoModel(modelId: ExtractModelId<VIDEO_MODELS>): Experimental_VideoModelV4;
  decisionModel(modelId: ExtractModelId<DECISION_MODELS>): Experimental_DecisionModelV4;
  /** @deprecated Use `decisionModel` instead. */
  evaluationModel(modelId: ExtractModelId<DECISION_MODELS>): Experimental_DecisionModelV4 & {
    doEvaluate: Experimental_DecisionModelV4['doDecide'];
  };
  extractionModel(modelId: ExtractModelId<EXTRACTION_MODELS>): Experimental_ExtractionModelV4;
} & (FILES extends FilesV4 ? {
  files(): FilesV4;
} : [FALLBACK] extends [{
  files: () => FilesV4;
}] ? {
  files(): FilesV4;
} : {
  files?(): FilesV4;
}) & (SKILLS extends SkillsV4 ? {
  skills(): SkillsV4;
} : [FALLBACK] extends [{
  skills: () => SkillsV4;
}] ? {
  skills(): SkillsV4;
} : {
  skills?(): SkillsV4;
});
type ExtractModelId<MODELS extends Record<string, unknown>> = Extract<keyof MODELS, string>;
declare const symbol: unique symbol;
declare class NoSuchProviderError extends NoSuchModelError$1 {
  private readonly [symbol];
  readonly providerId: string;
  readonly availableProviders: string[];
  constructor({ modelId, modelType, providerId, availableProviders, message }: {
    modelId: string;
    modelType: 'languageModel' | 'embeddingModel' | 'imageModel' | 'transcriptionModel' | 'speechModel' | 'rerankingModel' | 'videoModel' | 'decisionModel' | 'extractionModel' |
    /** @deprecated Use `decisionModel` instead. */
    'evaluationModel';
    providerId: string;
    availableProviders: string[];
    message?: string;
  });
  static isInstance(error: unknown): error is NoSuchProviderError;
}
/** @deprecated Use `Experimental_DecisionProviderRegistry` instead. */
type Experimental_EvaluationProviderRegistry<PROVIDERS extends Record<string, ProviderV4 | ProviderV3> = Record<string, ProviderV4 | ProviderV3>, SEPARATOR extends string = ':'> = DecisionProviderRegistry<PROVIDERS, SEPARATOR>;
/**
 * The result of a `rerank` call.
 * It contains the original documents, the reranked documents, and additional information.
 */
interface RerankResult<VALUE> {
  /**
   * The original documents that were reranked.
   */
  readonly originalDocuments: Array<VALUE>;
  /**
   * Reranked documents.
   *
   * Sorted by relevance score in descending order.
   *
   * Can be less than the original documents if there was a topN limit.
   */
  readonly rerankedDocuments: Array<VALUE>;
  /**
   * The ranking is a list of objects with the original index,
   * relevance score, and the reranked document.
   *
   * Sorted by relevance score in descending order.
   *
   * Can be less than the original documents if there was a topN limit.
   */
  readonly ranking: Array<{
    originalIndex: number;
    score: number;
    document: VALUE;
  }>;
  /**
   * Optional provider-specific metadata.
   */
  readonly providerMetadata?: ProviderMetadata;
  /**
   * Optional raw response data.
   */
  readonly response: {
    /**
     * ID for the generated response if the provider sends one.
     */
    id?: string;
    /**
     * Timestamp of the generated response.
     */
    timestamp: Date;
    /**
     * The ID of the model that was used to generate the response.
     */
    modelId: string;
    /**
     * Response headers.
     */
    headers?: Record<string, string>;
    /**
     * The response body.
     */
    body?: unknown;
  };
}
/**
 * Rerank documents using a reranking model. The type of the value is defined by the reranking model.
 *
 * @param model - The reranking model to use.
 * @param documents - The documents that should be reranked.
 * @param query - The query to rerank the documents against.
 * @param topN - Number of top documents to return.
 *
 * @param maxRetries - Maximum number of retries. Set to 0 to disable retries. Default: 2.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP headers to be sent with the request. Only applicable for HTTP-based providers.
 * @param providerOptions - Additional provider-specific options.
 * @param telemetry - Optional telemetry configuration.
 * @param runtimeContext - User-defined runtime context passed to callbacks and, when explicitly included, telemetry.
 *
 * @returns A result object that contains the reranked documents, the reranked indices, and additional information.
 */
declare function rerank<VALUE extends JSONObject | string, RUNTIME_CONTEXT extends Context = Context, MODEL extends RerankingModel = RerankingModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model: modelArg, documents, query, topN, maxRetries: maxRetriesArg, abortSignal, headers, providerOptions: providerOptionsInput, experimental_telemetry, telemetry, runtimeContext, onStart, experimental_onStart, onEnd, experimental_onEnd, _internal: { generateCallId } }: {
  /**
   * The reranking model to use.
   */
  model: MODEL;
  /**
   * The documents that should be reranked.
   */
  documents: Array<VALUE>;
  /**
   * The query to rerank the documents against.
   */
  query: string;
  /**
   * Number of top documents to return.
   */
  topN?: number;
  /**
   * Maximum number of retries per reranking model call. Set to 0 to disable retries.
   *
   * @default 2
   */
  maxRetries?: number;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request.
   * Only applicable for HTTP-based providers.
   */
  headers?: Record<string, string>;
  /**
   * Optional telemetry configuration.
   */
  telemetry?: TelemetryOptions<RUNTIME_CONTEXT>;
  /**
   * Optional telemetry configuration.
   *
   * @deprecated Use `telemetry` instead. This alias will be removed in a future major release.
   */
  experimental_telemetry?: TelemetryOptions<RUNTIME_CONTEXT>;
  /**
   * User-defined runtime context. Treat runtime context as immutable.
   */
  runtimeContext?: RUNTIME_CONTEXT;
  /**
   * Additional provider-specific options. They are passed through
   * to the provider from the AI SDK and enable provider-specific
   * functionality that can be fully encapsulated in the provider.
   */
  providerOptions?: OPTIONS;
  /**
   * Callback that is called when the rerank operation begins,
   * before the reranking model is called.
   */
  onStart?: Callback<RerankStartEvent<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the rerank operation begins,
   * before the reranking model is called.
   *
   * @deprecated Use `onStart` instead.
   */
  experimental_onStart?: Callback<RerankStartEvent<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the rerank operation completes,
   * after the reranking model returns.
   */
  onEnd?: Callback<RerankEndEvent<RUNTIME_CONTEXT>>;
  /**
   * Callback that is called when the rerank operation completes,
   * after the reranking model returns.
   *
   * @deprecated Use `onEnd` instead.
   */
  experimental_onEnd?: Callback<RerankEndEvent<RUNTIME_CONTEXT>>;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    generateCallId?: () => string;
  };
}): Promise<RerankResult<VALUE>>;
/**
 * Registers one or more telemetry integrations globally.
 */
declare function registerTelemetry(...integrations: Telemetry[]): void;
/**
 * Creates a Response object from a text stream.
 * Each text chunk is encoded as UTF-8 and sent as a separate chunk.
 * Sets a `Content-Type` header to `text/plain; charset=utf-8`.
 *
 * @param options - The options for creating the response.
 * @param options.status - Optional HTTP status code (default: 200).
 * @param options.statusText - Optional HTTP status text.
 * @param options.headers - Optional response headers.
 * @param options.stream - The text stream to send.
 * @returns A Response object with the text stream body.
 */
declare function createTextStreamResponse({ status, statusText, headers, stream }: ResponseInit & {
  stream: ReadableStream<string>;
}): Response;
/**
 * Writes a text stream to a Node.js ServerResponse object.
 * Each text chunk is encoded as UTF-8 and written as a separate chunk.
 * Sets a `Content-Type` header to `text/plain; charset=utf-8`.
 *
 * @param options - The options for piping the stream.
 * @param options.response - The Node.js ServerResponse to write to.
 * @param options.status - Optional HTTP status code.
 * @param options.statusText - Optional HTTP status text.
 * @param options.headers - Optional response headers.
 * @param options.stream - The text stream to pipe.
 * @returns A promise that resolves when the stream has been written.
 */
declare function pipeTextStreamToResponse({ response, status, statusText, headers, stream }: {
  response: ServerResponse;
  stream: ReadableStream<string>;
} & ResponseInit): Promise<void>;
/**
 * Converts a stream of `TextStreamPart` chunks into a stream of text deltas.
 */
declare function toTextStream<TOOLS extends ToolSet$1 = ToolSet$1>({ stream }: {
  stream: ReadableStream<TextStreamPart<TOOLS>>;
}): ReadableStream<string>;
type ToolSearchFunction = (options: {
  query: string;
  tools: Array<{
    name: string;
    description?: string;
  }>;
}) => string[] | PromiseLike<string[]>;
type ToolSearchInput = {
  query: string;
};
type ToolSearchOutput = {
  tools: Array<{
    name: string;
    description?: string;
  }>;
};
/**
 * Search deferred tools by name and description. The surrounding generation
 * binds the search registry and makes matches available on the next step.
 * Use directly or through code mode with `toolDiscovery: 'conversation'`.
 */
declare function toolSearch({ search, maxResults }?: {
  /**
   * Search eligible deferred tools and return their names in ranked order.
   * Supports synchronous and asynchronous callbacks. Unknown names and
   * duplicates are ignored before applying the result limit.
   */
  search?: ToolSearchFunction;
  /**
   * Maximum number of matching tools returned per search.
   *
   * @default 5
   */
  maxResults?: number;
}): Tool$1<ToolSearchInput, ToolSearchOutput> & {
  type: 'function';
};
/**
 * The result of a `transcribe` call.
 * It contains the transcript and additional information.
 */
interface TranscriptionResult {
  /**
   * The complete transcribed text from the audio.
   */
  readonly text: string;
  /**
   * Array of transcript segments with timing information.
   * Each segment represents a portion of the transcribed text with start and end times.
   * Segments retain the provider's behavior and may represent individual words.
   */
  readonly segments: Array<{
    /**
     * The text content of this segment.
     */
    readonly text: string;
    /**
     * The start time of this segment in seconds.
     */
    readonly startSecond: number;
    /**
     * The end time of this segment in seconds.
     */
    readonly endSecond: number;
  }>;
  /**
   * Word-level timings returned by the provider, whether explicitly requested
   * or returned by default. Undefined when the provider does not return them.
   */
  readonly words?: Array<{
    /**
     * The text of this word.
     */
    readonly text: string;
    /**
     * The start time of this word in seconds.
     */
    readonly startSecond: number;
    /**
     * The end time of this word in seconds.
     */
    readonly endSecond: number;
  }>;
  /**
   * The detected language of the audio content, as an ISO-639-1 code (e.g., 'en' for English).
   * May be undefined if the language couldn't be detected.
   */
  readonly language: string | undefined;
  /**
   * The total duration of the audio file in seconds.
   * May be undefined if the duration couldn't be determined.
   */
  readonly durationInSeconds: number | undefined;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: Array<Warning>;
  /**
   * Response metadata from the provider. There may be multiple responses if we made multiple calls to the model.
   */
  readonly responses: Array<TranscriptionModelResponseMetadata>;
  /**
   * Provider metadata from the provider.
   */
  readonly providerMetadata: Record<string, JSONObject>;
}
declare function transcribe<MODEL extends TranscriptionModel = TranscriptionModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model, audio, providerOptions: providerOptionsInput, timestampGranularities, maxRetries: maxRetriesArg, abortSignal, headers, telemetry, download: downloadFn, _internal: { generateCallId } }: {
  /**
   * The transcription model to use.
   */
  model: MODEL;
  /**
   * The audio data to transcribe.
   */
  audio: DataContent$1 | URL;
  /**
   * Additional provider-specific options that are passed through to the provider
   * as body parameters.
   *
   * The outer record is keyed by the provider name, and the inner
   * record is keyed by the provider-specific metadata key.
   * ```ts
   * {
   *   "openai": {
   *     "temperature": 0
   *   }
   * }
   * ```
   */
  providerOptions?: OPTIONS;
  /**
   * Word and segment timings to request.
   *
   * Supported adapters map this onto the provider's native control when the
   * matching provider option is omitted. An explicit provider option wins.
   * Supported adapters warn when they cannot return a requested granularity.
   * An empty array requests no shared timing granularity; provider defaults may vary.
   */
  timestampGranularities?: Array<TranscriptionModelV4TimestampGranularity>;
  /**
   * Maximum number of retries per transcript model call. Set to 0 to disable retries.
   *
   * @default 2
   */
  maxRetries?: number;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request.
   * Only applicable for HTTP-based providers.
   */
  headers?: Record<string, string>;
  /**
   * Optional telemetry configuration.
   */
  telemetry?: TelemetryOptions;
  /**
   * Custom download function for fetching audio from URLs.
   * Providing this option forces local downloading even when the provider
   * supports native URL transcription.
   * Use `createDownload()` from `ai` to create a download function with custom size limits.
   *
   * @default createDownload() (2 GiB limit)
   */
  download?: (options: {
    url: URL;
    abortSignal?: AbortSignal;
  }) => Promise<{
    data: Uint8Array;
    mediaType: string | undefined;
  }>;
  /**
   * Internal. For test use only. May change without notice.
   */
  _internal?: {
    generateCallId?: () => string;
  };
}): Promise<TranscriptionResult>;
type TranscriptionStreamPart = {
  type: 'transcript-delta';
  id?: string;
  delta: string;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  type: 'transcript-partial';
  id?: string;
  text: string;
  startSecond?: number;
  durationInSeconds?: number;
  channelIndex?: number;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  type: 'transcript-final';
  id?: string;
  text: string;
  startSecond?: number;
  endSecond?: number;
  channelIndex?: number;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  type: 'raw';
  rawValue: unknown;
} | {
  type: 'error';
  error: unknown;
};
interface StreamTranscriptionResult {
  /**
   * The final transcribed text.
   */
  readonly text: PromiseLike<string>;
  /**
   * Final transcript segments with timing information, if available.
   */
  readonly segments: PromiseLike<Array<{
    text: string;
    startSecond: number;
    endSecond: number;
  }>>;
  /**
   * The language of the transcript, if available.
   */
  readonly language: PromiseLike<string | undefined>;
  /**
   * The duration of the transcript in seconds, if available.
   */
  readonly durationInSeconds: PromiseLike<number | undefined>;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: PromiseLike<Array<Warning>>;
  /**
   * Response metadata.
   */
  readonly responses: PromiseLike<Array<TranscriptionModelResponseMetadata>>;
  /**
   * Additional provider-specific metadata.
   */
  readonly providerMetadata: PromiseLike<Record<string, JSONObject>>;
  /**
   * Full stream of transcription parts.
   *
   * This is a single-consumer live stream and can only be accessed once.
   * Access it before any result promise when both stream parts and final
   * results are needed; accessing a result promise first consumes the stream
   * internally and makes `fullStream` unavailable.
   */
  readonly fullStream: AsyncIterableStream<TranscriptionStreamPart>;
}
/**
 * Streams transcripts using a transcription model.
 *
 * @param model - The transcription model to use.
 * @param audio - Raw audio chunks to transcribe.
 * @param inputAudioFormat - The input audio format for the raw audio chunks.
 * @param providerOptions - Additional provider-specific options.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP/WebSocket headers to send when supported by the provider.
 * @param telemetry - Optional telemetry configuration.
 *
 * @returns A result object that contains the streaming transcript and final transcript metadata.
 */
declare function streamTranscription<MODEL extends TranscriptionModel = TranscriptionModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model, audio, inputAudioFormat, providerOptions: providerOptionsInput, abortSignal, headers, includeRawChunks, telemetry, _internal: { currentDate, generateCallId } }: {
  /**
   * The transcription model to use.
   */
  model: MODEL;
  /**
   * Raw audio chunks to transcribe.
   */
  audio: ReadableStream<Uint8Array | string>;
  /**
   * The input audio format for the raw audio chunks.
   */
  inputAudioFormat: SharedV4AudioFormat;
  /**
   * Additional provider-specific options.
   */
  providerOptions?: OPTIONS;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request, if supported by the provider.
   */
  headers?: Record<string, string>;
  /**
   * When true, providers should include raw provider chunks in the stream.
   */
  includeRawChunks?: boolean;
  /**
   * Optional telemetry configuration.
   */
  telemetry?: TelemetryOptions;
  /**
   * Internal test hooks.
   */
  _internal?: {
    currentDate?: () => Date;
    generateCallId?: () => string;
  };
}): StreamTranscriptionResult;
/**
 * @deprecated Use `transcribe` instead.
 */
declare const experimental_transcribe: typeof transcribe;
/**
 * @deprecated Use `streamTranscription` instead.
 */
declare const experimental_streamTranscribe: typeof streamTranscription;
/**
 * @deprecated Use `TranscriptionResult` instead.
 */
type Experimental_TranscriptionResult = TranscriptionResult;
/**
 * Stream parts emitted by `streamSpeechTranslation`.
 *
 * Speech translation model stream parts are passed through unchanged, except
 * for `stream-start`, `response-metadata`, and `finish`, which are consumed
 * internally and surfaced via the result promises.
 */
type SpeechTranslationStreamPart = {
  /**
   * Translated audio chunk in the target language.
   *
   * `Uint8Array` chunks contain raw audio bytes. `string` chunks contain
   * base64-encoded raw audio bytes.
   */
  type: 'audio';
  id?: string;
  audio: Uint8Array | string;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  /**
   * Append-only translated text delta.
   */
  type: 'output-text-delta';
  id?: string;
  delta: string;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  /**
   * Final translated text for a provider-defined segment or utterance.
   */
  type: 'output-text-final';
  id?: string;
  text: string;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  /**
   * Append-only source transcript delta.
   */
  type: 'source-transcript-delta';
  id?: string;
  delta: string;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  /**
   * Non-final source transcript text. The text may be revised by later parts.
   */
  type: 'source-transcript-partial';
  id?: string;
  text: string;
  startSecond?: number;
  endSecond?: number;
  channelIndex?: number;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  /**
   * Final source transcript text for a provider-defined segment or utterance.
   */
  type: 'source-transcript-final';
  id?: string;
  text: string;
  startSecond?: number;
  endSecond?: number;
  channelIndex?: number;
  providerMetadata?: SharedV4ProviderMetadata;
} | {
  /**
   * Raw provider chunks if enabled via `includeRawChunks`.
   */
  type: 'raw';
  rawValue: unknown;
} | {
  /**
   * Error parts are streamed, allowing for multiple errors.
   */
  type: 'error';
  error: unknown;
};
interface StreamSpeechTranslationResult {
  /**
   * The final source-language transcript of the input audio.
   */
  readonly sourceText: PromiseLike<string>;
  /**
   * The final translated text in the target language.
   *
   * May resolve to an empty string for providers that produce only audio
   * output.
   */
  readonly translationText: PromiseLike<string>;
  /**
   * The duration of the source audio in seconds, if available.
   */
  readonly durationInSeconds: PromiseLike<number | undefined>;
  /**
   * Usage information for the translation call, if reported by the provider.
   */
  readonly usage: PromiseLike<Experimental_SpeechTranslationModelV4Usage | undefined>;
  /**
   * Warnings for the call, e.g. unsupported settings.
   */
  readonly warnings: PromiseLike<Array<Warning>>;
  /**
   * Response metadata.
   */
  readonly response: PromiseLike<SpeechTranslationModelResponseMetadata>;
  /**
   * Additional provider-specific metadata.
   */
  readonly providerMetadata: PromiseLike<Record<string, JSONObject>>;
  /**
   * Full stream of translation parts.
   *
   * This is a single-consumer live stream and can only be accessed once.
   * Access it before any result promise when both stream parts and final
   * results are needed; accessing a result promise first consumes the stream
   * internally and makes `fullStream` unavailable.
   */
  readonly fullStream: AsyncIterableStream<SpeechTranslationStreamPart>;
}
/**
 * Streams speech-to-speech translations using a speech translation model.
 *
 * @param model - The speech translation model to use.
 * @param audio - Raw audio chunks to translate.
 * @param inputAudioFormat - The input audio format for the raw audio chunks.
 * @param targetLanguage - The language to translate the audio into.
 * @param sourceLanguage - The language of the source audio. Auto-detected when absent.
 * @param outputAudioFormat - The desired audio format for translated audio chunks.
 * @param providerOptions - Additional provider-specific options.
 * @param abortSignal - An optional abort signal that can be used to cancel the call.
 * @param headers - Additional HTTP/WebSocket headers to send when supported by the provider.
 * @param includeRawChunks - When true, providers include raw provider chunks in the stream as `raw` parts.
 *
 * @returns A result object that contains the streaming translation and final translation metadata.
 */
declare function streamSpeechTranslation<MODEL extends SpeechTranslationModel = SpeechTranslationModel, const OPTIONS extends ModelProviderOptionsInput<MODEL, OPTIONS> = ModelProviderOptionsInput<MODEL, never>>({ model, audio, inputAudioFormat, targetLanguage, sourceLanguage, outputAudioFormat, providerOptions: providerOptionsInput, abortSignal, headers, includeRawChunks, _internal: { currentDate } }: {
  /**
   * The speech translation model to use.
   */
  model: MODEL;
  /**
   * Raw audio chunks to translate.
   */
  audio: ReadableStream<Uint8Array | string>;
  /**
   * The input audio format for the raw audio chunks.
   */
  inputAudioFormat: SharedV4AudioFormat;
  /**
   * The language to translate the audio into, as a BCP-47-style language
   * tag (e.g. `en`, `es`, `fr-CA`). Supported values are provider-specific
   * and validated by the provider.
   */
  targetLanguage: string;
  /**
   * The language of the source audio, as a BCP-47-style language tag.
   * When absent, providers auto-detect the source language.
   */
  sourceLanguage?: string;
  /**
   * The desired audio format for translated audio chunks.
   * When absent, the provider default output format is used.
   */
  outputAudioFormat?: SharedV4AudioFormat;
  /**
   * Additional provider-specific options.
   */
  providerOptions?: OPTIONS;
  /**
   * Abort signal.
   */
  abortSignal?: AbortSignal;
  /**
   * Additional headers to include in the request, if supported by the provider.
   */
  headers?: Record<string, string>;
  /**
   * When true, providers should include raw provider chunks in the stream.
   */
  includeRawChunks?: boolean;
  /**
   * Internal test hooks.
   */
  _internal?: {
    currentDate?: () => Date;
  };
}): StreamSpeechTranslationResult;
/**
 * @deprecated Use `streamSpeechTranslation` instead.
 */
declare const experimental_streamTranslate: typeof streamSpeechTranslation;
/**
 * @deprecated Use `StreamSpeechTranslationResult` instead.
 */
type Experimental_StreamTranslationResult = StreamSpeechTranslationResult;
/**
 * @deprecated Use `SpeechTranslationStreamPart` instead.
 */
type Experimental_TranslationStreamPart = SpeechTranslationStreamPart;
/**
 * Options for the `DirectChatTransport` class.
 */
type DirectChatTransportOptions<CALL_OPTIONS, TOOLS extends ToolSet$1, RUNTIME_CONTEXT extends Context, OUTPUT extends Output, UI_MESSAGE extends UIMessage<unknown, never, InferUITools<TOOLS>>> = {
  /**
   * The agent to use for generating responses.
   */
  agent: Agent<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT>;
  /**
   * Options to pass to the agent when calling it.
   */
  options?: CALL_OPTIONS;
} & Omit<UIMessageStreamOptions<UI_MESSAGE>, 'onFinish'>;
/**
 * A transport that directly communicates with an Agent in-process,
 * without going through HTTP. This is useful for:
 * - Server-side rendering scenarios
 * - Testing without network
 * - Single-process applications
 *
 * @example
 * ```tsx
 * import { useChat } from '@ai-sdk/react';
 * import { DirectChatTransport } from 'ai';
 * import { myAgent } from './my-agent';
 *
 * const { messages, sendMessage } = useChat({
 *   transport: new DirectChatTransport({ agent: myAgent }),
 * });
 * ```
 */
declare class DirectChatTransport<CALL_OPTIONS = never, TOOLS extends ToolSet$1 = {}, RUNTIME_CONTEXT extends Context = Context, OUTPUT extends Output = never, UI_MESSAGE extends UIMessage<unknown, never, InferUITools<TOOLS>> = UIMessage<unknown, never, InferUITools<TOOLS>>> implements ChatTransport<UI_MESSAGE> {
  private readonly agent;
  private readonly agentOptions;
  private readonly uiMessageStreamOptions;
  constructor({ agent, options, ...uiMessageStreamOptions }: DirectChatTransportOptions<CALL_OPTIONS, TOOLS, RUNTIME_CONTEXT, OUTPUT, UI_MESSAGE>);
  sendMessages({ messages, abortSignal }: Parameters<ChatTransport<UI_MESSAGE>['sendMessages']>[0]): Promise<ReadableStream<UIMessageChunk>>;
  /**
   * Direct transport does not support reconnection since there is no
   * persistent server-side stream to reconnect to.
   *
   * @returns Always returns `null`
   */
  reconnectToStream(_options: Parameters<ChatTransport<UI_MESSAGE>['reconnectToStream']>[0]): Promise<ReadableStream<UIMessageChunk> | null>;
}
interface UploadFileResult {
  readonly providerReference: ProviderReference;
  readonly mediaType?: string;
  readonly filename?: string;
  /**
   * The size of the uploaded file in bytes, if reported by the provider.
   */
  readonly byteSize?: number;
  /**
   * When the file was created, if reported by the provider.
   */
  readonly createdAt?: Date;
  /**
   * When the provider will delete the file (retention expiry), if reported.
   */
  readonly expiresAt?: Date;
  readonly providerMetadata?: ProviderMetadata;
  readonly warnings: Array<Warning>;
}
/**
 * Uploads a file using a files API interface.
 *
 * @param api - The Files API interface to use for uploading.
 * @param data - The file data to upload (tagged `{ type: 'data' | 'text' | 'stream' }`).
 * Stream data is sent without buffering by providers that support streaming
 * uploads (others reject with `UnsupportedFunctionalityError`); the provider
 * consumes the stream — any failed upload, including validation failures
 * before a request is made, cancels it. Do not reuse it.
 * @param mediaType - Optional IANA media type. Auto-detected from file bytes
 * when omitted (falls back to `text/plain` for the `text` variant and
 * `application/octet-stream` for the `stream` variant, which cannot be sniffed).
 * @param filename - Optional filename for the uploaded file. Multipart-based
 * providers default it to `"blob"` when omitted.
 * @param abortSignal - Optional signal to cancel the upload.
 * @param headers - Optional additional HTTP headers for the request.
 * @param providerOptions - Additional provider-specific options.
 *
 * @returns A result object containing the provider reference, optional
 * metadata, and — when reported by the provider — `byteSize`, `createdAt`,
 * and `expiresAt` (the provider-applied retention expiry).
 */
declare function uploadFile({ api, data: dataArg, mediaType: mediaTypeArg, filename, abortSignal, headers, providerOptions }: {
  /**
   * The files API interface to use for uploading.
   * Can be a `FilesV4` instance or a `ProviderV4` instance with a `files()` method.
   */
  api: FilesV4 | ProviderV4;
} & Omit<FilesV4UploadFileCallOptions, 'mediaType' | 'data'> & {
  /**
   * The file data. Accepts the tagged `{ type: 'data' | 'text' }` shapes, or
   * the shorthand `Uint8Array | string` (treated as `{ type: 'data', data }`).
   */
  data: FilesV4UploadFileCallOptions['data'] | Uint8Array | string;
  /**
   * Optional IANA media type of the file. Auto-detected from file bytes when
   * omitted; falls back to `text/plain` for the `text` variant.
   */
  mediaType?: string;
}): Promise<UploadFileResult>;
type UploadSkillResult = Omit<SkillsV4UploadSkillResult, 'providerReference' | 'warnings'> & {
  readonly providerReference: ProviderReference;
  readonly warnings: Warning[];
};
type UploadSkillFile = Omit<SkillsV4File, 'data'> & {
  /**
   * The file data. Accepts the tagged `{ type: 'data' | 'text' }` shapes, or
   * the shorthand `Uint8Array | string` (treated as `{ type: 'data', data }`).
   */
  data: SkillsV4File['data'] | Uint8Array | string;
};
declare function uploadSkill({ api, files, displayTitle, providerOptions }: {
  api: SkillsV4 | ProviderV4;
} & Omit<SkillsV4UploadSkillCallOptions, 'files'> & {
  files: UploadSkillFile[];
}): Promise<UploadSkillResult>;
export { experimental_transcribe as $, GenerateTextResult as $i, RepairTextFunction as $n, InvalidToolApprovalError as $r, defaultInstructionsMiddleware as $t, dynamicTool as A, TextBatchRequest as Ai, GenerateVideoPrompt as An, NoSuchModelError as Ar, RealtimeClientEvent as At, UploadSkillResult as B, pipeAgentUIStreamToResponse as Bi, generateSpeech as Bn, ToolChoiceViolationError as Br, RealtimeUsage as Bt, ToolExecuteFunction as C, ImageBatchRequest as Ci, SplitMessagesResult as Cn, Experimental_ExtractionUnsupportedFieldTypeError as Cr, RealtimeState as Ct, asSchema as D, StartBatchResult as Di, experimental_getVideoStatus as Dn, LoadAPIKeyError as Dr, RealtimeConnection as Dt, VerifyGatewayWebhookOptions as E, StartBatchOptions as Ei, GetVideoStatusResult as En, JSONParseError as Er, getRealtimeToolDefinitions as Et, parseJsonEventStream as F, fingerprintTools as Fi, streamSpeech as Fn, RetryError as Fr, RealtimeServerConnection as Ft, Experimental_StreamTranslationResult as G, InferAgentUIMessage as Gi, ObjectStreamPart as Gn, NoTranscriptGeneratedError as Gr, wrapImageModel as Gt, UploadFileResult as H, createAgentUIStream as Hi, GeneratedAudioFile as Hn, StreamProviderError as Hr, encodeRealtimeAudio as Ht, tool as I, ChunkDetector as Ii, SpeechStreamPart as In, MessageConversionError as Ir, RealtimeServerEvent as It, streamSpeechTranslation as J, GenerateTextInclude as Ji, getTextFromDataUrl as Jn, NoObjectGeneratedError as Jr, addToolInputExamplesMiddleware as Jt, Experimental_TranslationStreamPart as K, ModelAwareToolLoopAgent as Ki, StreamObjectResult as Kn, NoSpeechGeneratedError as Kr, wrapEmbeddingModel as Kt, verifyGatewayWebhook as L, smoothStream as Li, SpeechStreamUsage as Ln, InvalidMessageRoleError as Lr, RealtimeSessionConfig as Lt, gateway as M, GenerateImageCall as Mi, GenerateVideoResult as Mn, TooManyEmbeddingValuesForCallError as Mr, RealtimeFactoryGetTokenOptions as Mt, generateId as N, GenerateImageResult as Ni, Experimental_SpeechResult as Nn, TypeValidationError as Nr, RealtimeFactoryGetTokenResult as Nt, createGateway as O, TextBatchGenerationResult as Oi, StartVideoResult as On, LoadSettingError as Or, RealtimeWebSocketConstructor as Ot, jsonSchema as P, detectToolDrift as Pi, experimental_generateSpeech as Pn, UnsupportedFunctionalityError as Pr, RealtimeModel as Pt, experimental_streamTranscribe as Q, AgentStreamParameters as Qi, generateObject as Qn, InvalidToolApprovalSignatureError as Qr, defaultSettingsMiddleware as Qt, zodSchema as R, pruneMessages as Ri, SpeechTextPart as Rn, InvalidDataContentError as Rr, RealtimeSessionIntent as Rt, ToolApprovalResponse as S, ImageBatchItemResult as Si, SplitMessagesOptions as Sn, Experimental_ExtractionRefusalError as Sr, RealtimeSessionOptions as St, ToolSet as T, ListBatchesResult as Ti, splitMessages as Tn, InvalidResponseDataError as Tr, RealtimeSessionState as Tt, DirectChatTransport as U, JsonToSseTransformStream as Ui, StreamObjectOnFinishCallback as Un, NoVideoGeneratedError as Ur, resampleAudio as Ut, uploadFile as V, createAgentUIStreamResponse as Vi, SpeechResult as Vn, ToolCallRepairError as Vr, decodeRealtimeAudio as Vt, DirectChatTransportOptions as W, convertToModelMessages as Wi, streamObject as Wn, NoTranslationGeneratedError as Wr, wrapProvider as Wt, StreamSpeechTranslationResult as X, Agent as Xi, cosineSimilarity as Xn, MissingToolResultsError as Xr, extractReasoningMiddleware as Xt, SpeechTranslationStreamPart as Y, generateText as Yi, createDownload as Yn, NoImageGeneratedError as Yr, simulateStreamingMiddleware as Yt, Experimental_TranscriptionResult as Z, AgentCallParameters as Zi, consumeStream as Zn, ToolCallNotFoundForApprovalError as Zr, extractJsonMiddleware as Zt, InferToolInput as _, CancelBatchOptions as _i, markSummaryMessage as _n, DownloadError as _r, ProviderRegistryProvider as _t, Experimental_ToolCallerTool as a, cancelBatch as ai, validateModelMessages as an, Experimental_EvaluateEndEvent as ar, toolSearch as at, Tool as b, GetBatchStatusOptions as bi, MessageExchange as bn, Experimental_DecisionUnsupportedQuestionTypeError as br, RealtimeSetupResponse as bt, GatewayBatchWebhookEvent as c, listBatches as ci, TokenUsageRecord as cn, Experimental_EvaluationModel as cr, createTextStreamResponse as ct, GatewayVideoWebhookEvent as d, BatchError as di, TokenUsageTotals as dn, Experimental_EvaluationQuestion as dr, RerankResult as dt, LanguageModelStreamPart as ea, InvalidStreamPartError as ei, defaultEmbeddingSettingsMiddleware as en, GenerateObjectResult as er, streamTranscription as et, GatewayWebhookError as f, BatchItemResult as fi, tokenUsage as fn, Experimental_EvaluationResult as fr, Experimental_EvaluationProviderRegistry as ft, InferSchema as g, BatchStatus as gi, isSummaryMessage as gn, APICallError as gr, ExtractionProviderRegistry as gt, IdGenerator as h, BatchRequest as hi, extractSummary as hn, AISDKError as hr, DecisionProviderRegistry as ht, Experimental_SandboxSession as i, EmbedResult as ii, ValidateModelMessagesResult as in, Experimental_DecisionQuestion as ir, TranscriptionResult as it, experimental_toolCaller as j, generateImage as ji, experimental_generateVideo as jn, NoSuchProviderReferenceError as jr, RealtimeFactory as jt, createIdGenerator as k, TextBatchItemResult as ki, experimental_startVideo as kn, NoContentGeneratedError as kr, connectRealtime as kt, GatewayModelId as l, startBatch as li, TokenUsageRecordMeta as ln, Experimental_EvaluationModelCallEndEvent as lr, registerTelemetry as lt, GatewayWebhookVerificationError as m, BatchReference as mi, createSummaryMessage as mn, decide as mr, customProvider as mt, Experimental_SandboxFileStat as n, prepareTools as na, EmbedManyResult as ni, MessageValidationIssueCode as nn, Experimental_ExtractionSource as nr, TranscriptionStreamPart as nt, FlexibleSchema as o, getBatchResults as oi, TokenUsage as on, Experimental_EvaluateStartEvent as or, toTextStream as ot, GatewayWebhookEvent as p, BatchProvider as pi, ExtractSummaryResult as pn, experimental_evaluate as pr, NoSuchProviderError as pt, experimental_streamTranslate as q, ToolLoopAgentSettings as qi, SerialJobExecutor as qn, NoOutputGeneratedError as qr, wrapLanguageModel as qt, Experimental_SandboxProcess as r, ImageModelResponseMetadata as ra, embed as ri, ValidateModelMessagesOptions as rn, extract as rr, transcribe as rt, GatewayAsyncJobMetadata as s, getBatchStatus as si, TokenUsageOptions as sn, Experimental_EvaluationAnswer as sr, pipeTextStreamToResponse as st, Experimental_SandboxDirectoryEntry as t, streamLanguageModelCall as ta, embedMany as ti, MessageValidationIssue as tn, Experimental_ExtractionField as tr, StreamTranscriptionResult as tt, GatewayProviderMetadata as u, Batch as ui, TokenUsageSnapshot as un, Experimental_EvaluationModelCallStartEvent as ur, rerank as ut, InferToolOutput as v, CancelBatchResult as vi, MapToolResultContext as vn, EmptyResponseBodyError as vr, createProviderRegistry as vt, ToolExecutionOptions as w, ListBatchesOptions as wi, groupMessageExchanges as wn, InvalidPromptError as wr, RealtimeStatus as wt, ToolApprovalRequest as x, ImageBatchGenerationResult as xi, MessageExchangeKind as xn, Experimental_EvaluationUnsupportedQuestionTypeError as xr, AbstractRealtimeSession as xt, Schema as y, GetBatchResultsOptions as yi, mapToolResults as yn, Experimental_DecisionRefusalError as yr, experimental_createProviderRegistry as yt, uploadSkill as z, filterActiveTools as zi, StreamSpeechResult as zn, UnsupportedModelVersionError as zr, RealtimeToolDefinition as zt };
//# sourceMappingURL=index-4ec6fb9b.d.ts.map