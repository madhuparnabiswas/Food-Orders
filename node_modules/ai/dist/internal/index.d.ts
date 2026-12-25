import { $i as GenerateTextResult, ea as LanguageModelStreamPart, na as prepareTools } from "../index-4ec6fb9b.js";
import { Context, Experimental_SandboxSession, FlexibleSchema, InferToolSetContext, ModelMessage, RetryFunction, ShouldRetryFunction, Tool, ToolApprovalRequest, ToolApprovalResponse, ToolResultOutput, ToolResultPart, ToolSet, convertAsyncIteratorToReadableStream } from "@ai-sdk/provider-utils";
import { $i as LanguageModelCallOptions, $t as ToolsContextSettings, Aa as addLanguageModelUsage, At as GenerateTextOnStepStartCallback, Ba as LanguageModelResponseMetadata, Ca as LogWarningsFunction, Ct as GenerateTextOnAbortCallback, Dt as GenerateTextOnStepEndCallback, Ea as Warning, Et as GenerateTextOnStartCallback, Fi as ToolResultPart$1, Gr as StepResult, Ha as LanguageModelRequestMetadata, Hn as StaticToolOutputDenied, Jn as createAsyncIterableStream, Jr as DynamicToolResult, Ka as FinishReason, Ma as createNullLanguageModelUsage, Mn as StoppedBy, Ot as GenerateTextOnStepErrorCallback, Pi as ToolModelMessage$1, Ur as DefaultStepResult, Va as ResponseMessage, Wn as InferCompleteOutput, Xr as TypedToolResult, Ya as ToolChoice, Yr as StaticToolResult, _a as DownloadFunction, _i as StandardizedPrompt, ai as ReasoningFileOutput, cn as ToolCallRepairFunction, di as IncludedContext, ei as ToolApprovalResponseOutput, en as ToolInputRefinement, fi as IncludedToolsContext, fn as ResolvedToolCallers, gi as Callback, gn as ToolApprovalStatus, hn as ToolApprovalConfiguration, ii as TypedToolCall, in as OnToolExecutionStartCallback, ja as asLanguageModelUsage, ka as LanguageModelUsage, kt as GenerateTextOnStepFinishCallback, li as GeneratedFile, ni as DynamicToolCall, oi as ReasoningOutput, pi as TelemetryOptions, qa as LanguageModel, qr as ContentPart, ri as StaticToolCall, rn as OnToolExecutionEndCallback, sn as ToolOutput, st as TelemetryDispatcher, ti as ToolApprovalRequestOutput, un as InvalidToolInputError, va as createDefaultDownloadFunction, vi as standardizePrompt, wa as logWarnings, wi as AssistantModelMessage$1, wt as GenerateTextOnEndCallback, zi as Instructions, zt as Output } from "../parse-partial-json-40146110.js";
import { LanguageModelV4, LanguageModelV4Content, LanguageModelV4Prompt, LanguageModelV4ToolCall, LanguageModelV4ToolChoice, LanguageModelV4ToolResultOutput, SharedV4Warning } from "@ai-sdk/provider";
export declare function convertToLanguageModelPrompt({ prompt, supportedUrls, download, abortSignal, provider, warnings }: {
  prompt: StandardizedPrompt;
  supportedUrls: Record<string, RegExp[]>;
  download: DownloadFunction | undefined;
  abortSignal?: AbortSignal;
  provider?: string;
  warnings?: Warning[];
}): Promise<LanguageModelV4Prompt>;
/**
 * Downloads files from URLs in the user messages.
 */
export declare function downloadAssets(messages: ModelMessage[], download: DownloadFunction, supportedUrls: Record<string, RegExp[]>, abortSignal?: AbortSignal): Promise<Record<string, {
  mediaType: string | undefined;
  data: Uint8Array;
}>>;
export declare function mapToolResultOutput({ output, provider, warnings, downloadedAssets }: {
  output: ToolResultOutput;
  provider?: string;
  warnings?: Warning[];
  downloadedAssets: Record<string, {
    mediaType: string | undefined;
    data: Uint8Array;
  }>;
}): LanguageModelV4ToolResultOutput;
export declare function createToolModelOutput({ toolCallId, input, output, tool, errorMode }: {
  toolCallId: string;
  input: unknown;
  output: unknown;
  tool: Tool | undefined;
  errorMode: 'none' | 'text' | 'json';
}): Promise<ToolResultOutput>;
export declare function prepareToolChoice({ toolChoice }: {
  toolChoice: ToolChoice<any> | undefined;
}): LanguageModelV4ToolChoice;
/**
 * Validates model call options and returns a new object with normalized values.
 */
export declare function prepareLanguageModelCallOptions({ maxOutputTokens, temperature, topP, topK, presencePenalty, frequencyPenalty, seed, stopSequences, reasoning }: LanguageModelCallOptions): LanguageModelCallOptions;
/**
 * Validate and prepare retries.
 */
export declare function prepareRetries({ maxRetries, initialDelayInMs, abortSignal, additionalRetryableError, parameter, defaultMaxRetries }: {
  maxRetries: number | undefined;
  initialDelayInMs?: number;
  abortSignal: AbortSignal | undefined;
  additionalRetryableError?: ShouldRetryFunction;
  parameter?: string;
  defaultMaxRetries?: number;
}): {
  maxRetries: number;
  retry: RetryFunction;
};
export declare function resolveLanguageModel(model: LanguageModel, onWarning?: LogWarningsFunction): LanguageModelV4;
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
export declare function mergeAbortSignals(...signals: (AbortSignal | null | undefined | number)[]): AbortSignal | undefined;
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
export declare function setAbortTimeout({ abortController, label, timeoutMs }: {
  abortController: AbortController | undefined;
  label: string;
  timeoutMs: number | undefined;
}): ReturnType<typeof setTimeout> | undefined;
/**
 * Creates an async callback that invokes the provided callbacks in parallel.
 * Undefined callbacks are skipped, and thrown or rejected callback errors are
 * ignored.
 *
 * @param callbacks The callbacks to invoke for each event.
 * @returns A callback that forwards each event to all callbacks and waits for
 * them to settle.
 */
export declare function mergeCallbacks<EVENT>(...callbacks: Array<Callback<EVENT> | undefined>): Callback<EVENT>;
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
export declare function mergeObjects<T extends object, U extends object>(base: T | undefined, overrides: U | undefined): (T & U) | T | U | undefined;
/**
 * Creates a telemetry dispatcher that sends telemetry events
 * to the resolved set of integrations.
 *
 * When per-call integrations are provided, they take precedence over the globally
 * registered integrations for that call. When no per-call integrations are
 * provided, the globally registered integrations are used.
 *
 * @param args.telemetry - Optional per-call telemetry settings and integrations.
 *
 * @returns A telemetry dispatcher that fans out lifecycle events to the
 * resolved set of integrations.
 */
export declare function createTelemetryDispatcher({ telemetry }: {
  telemetry?: TelemetryOptions;
}): TelemetryDispatcher;
/**
 * Returns a shallow copy of the runtime context with only top-level
 * properties marked for telemetry inclusion.
 */
export declare function filterIncludedContext<CONTEXT extends Context>({ context, includeContext }: {
  context: CONTEXT;
  includeContext: IncludedContext<CONTEXT>;
}): Context;
/**
 * Telemetry dispatcher for text generation with callbacks typed to the
 * operation-specific tool set, runtime context, and output shape.
 */
type RestrictedTelemetryDispatcher<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context, OUTPUT extends Output> = Omit<TelemetryDispatcher, 'onStart' | 'onStepStart' | 'onStepEnd' | 'onStepFinish' | 'onStepError' | 'onEnd' | 'onAbort' | 'onToolExecutionStart' | 'onToolExecutionEnd'> & {
  onStart: GenerateTextOnStartCallback<TOOLS, RUNTIME_CONTEXT, OUTPUT>;
  onStepStart: GenerateTextOnStepStartCallback<TOOLS, RUNTIME_CONTEXT, OUTPUT>;
  onStepEnd: GenerateTextOnStepEndCallback<TOOLS, RUNTIME_CONTEXT>;
  /** @deprecated Use `onStepEnd` instead. */
  onStepFinish: GenerateTextOnStepFinishCallback<TOOLS, RUNTIME_CONTEXT>;
  onStepError: GenerateTextOnStepErrorCallback<TOOLS, RUNTIME_CONTEXT, OUTPUT>;
  onEnd: GenerateTextOnEndCallback<TOOLS, RUNTIME_CONTEXT>;
  onAbort?: GenerateTextOnAbortCallback<TOOLS, RUNTIME_CONTEXT>;
  onToolExecutionStart?: OnToolExecutionStartCallback<TOOLS>;
  onToolExecutionEnd?: OnToolExecutionEndCallback<TOOLS>;
};
/**
 * Creates a telemetry dispatcher that only includes configured runtime context
 * properties in text-generation lifecycle events before dispatching them.
 */
export declare function createRestrictedTelemetryDispatcher<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context, OUTPUT extends Output>({ telemetry, includeRuntimeContext, includeToolsContext }: {
  telemetry?: TelemetryOptions<RUNTIME_CONTEXT, TOOLS>;
  includeRuntimeContext: IncludedContext<RUNTIME_CONTEXT>;
  includeToolsContext?: IncludedToolsContext<TOOLS>;
}): RestrictedTelemetryDispatcher<TOOLS, RUNTIME_CONTEXT, OUTPUT>;
export declare function parseToolCall<TOOLS extends ToolSet>({ toolCall, tools, repairToolCall, refineToolInput, messages, instructions, abortSignal }: {
  toolCall: LanguageModelV4ToolCall;
  tools: TOOLS | undefined;
  repairToolCall: ToolCallRepairFunction<TOOLS> | undefined;
  refineToolInput?: ToolInputRefinement<TOOLS> | undefined;
  instructions: Instructions | undefined;
  messages: ModelMessage[];
  abortSignal?: AbortSignal;
}): Promise<TypedToolCall<TOOLS>>;
declare const streamRetryAttemptBoundarySymbol: unique symbol;
type StreamRetryAttemptBoundaryPart = {
  [streamRetryAttemptBoundarySymbol]: true;
  warnings: Array<SharedV4Warning>;
};
type ToolExecutionEndStreamPart = {
  type: 'tool-execution-end';
  toolCallId: string;
  toolExecutionMs: number;
};
type ExecuteToolsStreamPart<TOOLS extends ToolSet = ToolSet> = LanguageModelStreamPart<TOOLS> | StaticToolOutputDenied<TOOLS> | ToolExecutionEndStreamPart | StreamRetryAttemptBoundaryPart;
export declare function isOutputChunk(chunk: Exclude<ExecuteToolsStreamPart, StreamRetryAttemptBoundaryPart>): boolean;
/**
 * Validates a tool context value against the tool's optional context schema.
 *
 * When no context schema is defined, the original context value is returned as-is.
 * Otherwise, the context is validated and normalized through the schema before
 * being passed into tool execution and approval hooks.
 *
 * @throws {TypeValidationError} When the provided tool context does not match
 * the tool's declared `contextSchema`.
 */
export declare function validateToolContext<CONTEXT>({ toolName, context, contextSchema }: {
  toolName: string;
  context: unknown;
  contextSchema: FlexibleSchema<CONTEXT> | undefined;
}): Promise<CONTEXT>;
/** Create discovery state for one generation, never for a shared tool instance. */
export declare function createToolSearchState({ tools, toolCallers }: {
  tools: ToolSet | undefined;
  toolCallers: ResolvedToolCallers | undefined;
}): (activeTools: ToolSet | undefined, options?: {
  toolsContext?: InferToolSetContext<ToolSet>;
  experimental_sandbox?: Experimental_SandboxSession;
  messages?: ModelMessage[];
}) => ToolSet | undefined;
/**
 * Logs the warning for the default stopWhen condition.
 */
export declare function logDefaultStopConditionWarning({ stepCount, provider, modelId, onWarning }: {
  stepCount: number;
  provider: string;
  modelId: string;
  onWarning?: LogWarningsFunction;
}): void;
type CollectedToolApprovals<TOOLS extends ToolSet> = {
  approvalRequest: ToolApprovalRequest;
  approvalResponse: ToolApprovalResponse;
  toolCall: TypedToolCall<TOOLS>;
  existingToolResult?: ToolResultPart;
};
/**
 * If the last message is a tool message, this function collects all tool approvals
 * from that message.
 */
export declare function collectToolApprovals<TOOLS extends ToolSet>({ messages }: {
  messages: ModelMessage[];
}): {
  approvedToolApprovals: Array<CollectedToolApprovals<TOOLS>>;
  deniedToolApprovals: Array<CollectedToolApprovals<TOOLS>>;
};
export declare function signToolApproval({ secret, approvalId, toolCallId, toolName, input }: {
  secret: string | Uint8Array;
  approvalId: string;
  toolCallId: string;
  toolName: string;
  input: unknown;
}): Promise<string>;
export declare function verifyToolApprovalSignature({ secret, signature, approvalId, toolCallId, toolName, input }: {
  secret: string | Uint8Array;
  signature: string;
  approvalId: string;
  toolCallId: string;
  toolName: string;
  input: unknown;
}): Promise<boolean>;
/**
 * Re-validates approved tool approvals reconstructed from client-supplied
 * message history before they are executed. Checks HMAC signature (when
 * configured), input schema, and approval policy.
 */
export declare function validateApprovedToolApprovals<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context | unknown | never>({ approvedToolApprovals, tools, toolApproval, messages, toolsContext, runtimeContext, toolApprovalSecret, refineToolInput, abortSignal }: {
  approvedToolApprovals: Array<CollectedToolApprovals<TOOLS>>;
  tools: TOOLS | undefined;
  toolApproval: ToolApprovalConfiguration<TOOLS, RUNTIME_CONTEXT> | undefined;
  messages: ModelMessage[];
  toolsContext: InferToolSetContext<TOOLS>;
  runtimeContext: RUNTIME_CONTEXT;
  toolApprovalSecret?: string | Uint8Array;
  refineToolInput?: ToolInputRefinement<TOOLS>;
  abortSignal?: AbortSignal;
}): Promise<{
  approvedToolApprovals: Array<CollectedToolApprovals<TOOLS>>;
  deniedToolApprovals: Array<CollectedToolApprovals<TOOLS>>;
  invalidToolApprovals: Array<CollectedToolApprovals<TOOLS> & {
    error: InvalidToolInputError;
  }>;
}>;
/**
 * Resolves the approval state for a tool call by checking user-supplied and tool-defined
 * approval settings, and normalizes the result to the object status shape.
 * User-defined approval settings take precedence over tool-defined settings.
 * If no approval settings are provided, the tool call does not require approval.
 */
export declare function resolveToolApproval<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context | unknown | never>({ tools, toolCall, toolApproval, messages, toolsContext, runtimeContext }: {
  /**
   * Tools that are available for the model to call.
   */
  tools: TOOLS | undefined;
  /**
   * Valid tool call.
   */
  toolCall: TypedToolCall<TOOLS>;
  /**
   * User-defined approval configuration for tools.
   *
   * This configuration takes precedence over tool-defined approval settings.
   */
  toolApproval: ToolApprovalConfiguration<TOOLS, RUNTIME_CONTEXT> | undefined;
  /**
   * Messages that were sent to the language model to initiate the response that contained the tool call.
   */
  messages: ModelMessage[];
  /**
   * Tool context as defined by the tool's context schema.
   */
  toolsContext: InferToolSetContext<TOOLS>;
  /**
   * User-defined runtime context (same as `runtimeContext` on `generateText` / `streamText`).
   */
  runtimeContext: RUNTIME_CONTEXT;
}): Promise<Exclude<ToolApprovalStatus, string | undefined>>;
/**
 * Converts the result of a `generateText` or `streamText` call to a list of response messages.
 */
export declare function toResponseMessages<TOOLS extends ToolSet>({ content: inputContent, runningToolResults, tools }: {
  content: Array<ContentPart<TOOLS>>;
  runningToolResults?: ToolResultPart$1[];
  tools: TOOLS | undefined;
}): Promise<Array<AssistantModelMessage$1 | ToolModelMessage$1>>;
export declare class DefaultGenerateTextResult<TOOLS extends ToolSet, RUNTIME_CONTEXT extends Context, OUTPUT extends Output> implements GenerateTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT> {
  readonly steps: GenerateTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>['steps'];
  readonly totalUsage: LanguageModelUsage;
  readonly stoppedBy: StoppedBy | undefined;
  private readonly _output;
  constructor(options: {
    initialResponseMessages: Array<ResponseMessage>;
    steps: GenerateTextResult<TOOLS, RUNTIME_CONTEXT, OUTPUT>['steps'];
    output: InferCompleteOutput<OUTPUT> | undefined;
    totalUsage: LanguageModelUsage;
    stoppedBy?: StoppedBy;
  });
  private readonly initialResponseMessages;
  get finalStep(): StepResult<TOOLS, RUNTIME_CONTEXT>;
  get content(): ContentPart<TOOLS>[];
  get text(): string;
  get files(): GeneratedFile[];
  get reasoningText(): string | undefined;
  get reasoning(): (ReasoningFileOutput | ReasoningOutput)[];
  get toolCalls(): TypedToolCall<TOOLS>[];
  get staticToolCalls(): StaticToolCall<TOOLS>[];
  get dynamicToolCalls(): DynamicToolCall[];
  get toolResults(): TypedToolResult<TOOLS>[];
  get staticToolResults(): StaticToolResult<TOOLS>[];
  get dynamicToolResults(): DynamicToolResult[];
  get sources(): import("@ai-sdk/provider").LanguageModelV4Source[];
  get finishReason(): FinishReason;
  get rawFinishReason(): string | undefined;
  get warnings(): import("@ai-sdk/provider").SharedV4Warning[];
  get providerMetadata(): import("@ai-sdk/provider").SharedV4ProviderMetadata | undefined;
  get response(): LanguageModelResponseMetadata;
  get responseMessages(): ResponseMessage[];
  get request(): LanguageModelRequestMetadata;
  get usage(): LanguageModelUsage;
  get output(): NonNullable<InferCompleteOutput<OUTPUT>>;
}
type GeneratedFileData = Extract<LanguageModelV4Content, {
  type: 'file' | 'reasoning-file';
}>['data'];
type GeneratedFileDataCache = WeakMap<GeneratedFileData, string | Uint8Array>;
export declare function convertLanguageModelContent<TOOLS extends ToolSet>({ content, toolCalls, toolOutputs, toolApprovalRequests, toolApprovalResponses, tools, download, abortSignal, generatedFileDataCache }: {
  content: Array<LanguageModelV4Content>;
  toolCalls: Array<TypedToolCall<TOOLS>>;
  toolOutputs: Array<ToolOutput<TOOLS>>;
  toolApprovalRequests: Array<ToolApprovalRequestOutput<TOOLS>>;
  toolApprovalResponses: Array<ToolApprovalResponseOutput<TOOLS>>;
  tools: TOOLS | undefined;
  download?: DownloadFunction;
  abortSignal?: AbortSignal;
  generatedFileDataCache?: GeneratedFileDataCache;
}): Promise<Array<ContentPart<TOOLS>>>;
/**
 * Calculates a token rate in tokens per second.
 *
 * Returns 0 when the token count is unknown, the duration is unknown or 0, or
 * the computed rate cannot be represented as a finite JSON-safe number.
 */
export declare function calculateTokensPerSecond({ tokens, durationMs }: {
  tokens: number | undefined;
  durationMs: number | undefined;
}): number;
/**
 * Validates the maximum number of tool calls that may execute concurrently.
 */
export declare function prepareToolCallConcurrency(toolCallConcurrency: number | undefined): number | undefined;
/**
 * Maps items with an optional concurrency limit while preserving result order.
 *
 * Workers claim items in input order. When the signal is aborted or an
 * execution rejects, no additional queued items are started.
 */
export declare function mapWithConcurrency<INPUT, OUTPUT>({ items, concurrency, abortSignal, execute }: {
  items: Array<INPUT>;
  concurrency: number | undefined;
  abortSignal?: AbortSignal;
  execute: (item: INPUT, index: number) => Promise<OUTPUT>;
}): Promise<Array<OUTPUT>>;
export { type CollectedToolApprovals, DefaultStepResult, type DownloadFunction, type ToolsContextSettings, addLanguageModelUsage, asLanguageModelUsage, convertAsyncIteratorToReadableStream, createAsyncIterableStream, createDefaultDownloadFunction, createNullLanguageModelUsage, logWarnings, prepareLanguageModelCallOptions as prepareCallSettings, prepareTools, standardizePrompt };
//# sourceMappingURL=index.d.ts.map