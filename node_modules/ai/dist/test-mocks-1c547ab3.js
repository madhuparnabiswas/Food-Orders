import { EXPERIMENTAL_EMBEDDING_MODEL_MAX_INPUT_BYTES_PER_CALL } from "@ai-sdk/provider-utils";
import { NoSuchModelError } from "@ai-sdk/provider";
// src/test/not-implemented.ts
function notImplemented() {
	throw new Error("Not implemented");
}
// src/test/decision-mock-model-v4.ts
var DecisionMockModelV4 = class {
	/** @deprecated Use `doDecide` instead. */
	doEvaluate(options) {
		return this.doDecide(options);
	}
	constructor({ provider = "mock-provider", modelId = "mock-model-id", supportedQuestionTypes = [
		"choice",
		"score",
		"boolean"
	], doDecide, doEvaluate } = {}) {
		this.specificationVersion = "v4";
		this.provider = provider;
		this.modelId = modelId;
		this.supportedQuestionTypes = supportedQuestionTypes;
		this.doDecide = doDecide ?? doEvaluate ?? notImplemented;
	}
};
// src/test/mock-embedding-model-v3.ts
var MockEmbeddingModelV3 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", maxEmbeddingsPerCall = 1, supportsParallelCalls = false, doEmbed = notImplemented } = {}) {
		this.specificationVersion = "v3";
		this.doEmbedCalls = [];
		this.provider = provider;
		this.modelId = modelId;
		this.maxEmbeddingsPerCall = maxEmbeddingsPerCall ?? void 0;
		this.supportsParallelCalls = supportsParallelCalls;
		this.doEmbed = async (options) => {
			this.doEmbedCalls.push(options);
			if (typeof doEmbed === "function") return doEmbed(options);
			else if (Array.isArray(doEmbed)) return doEmbed[this.doEmbedCalls.length - 1];
			else return doEmbed;
		};
	}
};
// src/test/mock-embedding-model-v4.ts
var MockEmbeddingModelV4 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", maxEmbeddingsPerCall = 1, maxInputBytesPerCall, supportsParallelCalls = false, doEmbed = notImplemented } = {}) {
		this.specificationVersion = "v4";
		this.doEmbedCalls = [];
		this.provider = provider;
		this.modelId = modelId;
		this.maxEmbeddingsPerCall = maxEmbeddingsPerCall ?? void 0;
		this[EXPERIMENTAL_EMBEDDING_MODEL_MAX_INPUT_BYTES_PER_CALL] = maxInputBytesPerCall;
		this.supportsParallelCalls = supportsParallelCalls;
		this.doEmbed = async (options) => {
			this.doEmbedCalls.push(options);
			if (typeof doEmbed === "function") return doEmbed(options);
			else if (Array.isArray(doEmbed)) return doEmbed[this.doEmbedCalls.length - 1];
			else return doEmbed;
		};
	}
};
// src/test/extraction-mock-model-v4.ts
var ExtractionMockModelV4 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", supportedFieldTypes = [
		"text",
		"number",
		"date",
		"time",
		"datetime",
		"duration",
		"list"
	], doExtract = notImplemented } = {}) {
		this.specificationVersion = "v4";
		this.provider = provider;
		this.modelId = modelId;
		this.supportedFieldTypes = supportedFieldTypes;
		this.doExtract = doExtract;
	}
};
// src/test/mock-image-model-v3.ts
var MockImageModelV3 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", maxImagesPerCall = 1, doGenerate = notImplemented } = {}) {
		this.specificationVersion = "v3";
		this.provider = provider;
		this.modelId = modelId;
		this.maxImagesPerCall = maxImagesPerCall;
		this.doGenerate = doGenerate;
	}
};
// src/test/mock-image-model-v4.ts
var MockImageModelV4 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", maxImagesPerCall = 1, supportsFileInputs, supportsMaskInputs, doGenerate = notImplemented } = {}) {
		this.specificationVersion = "v4";
		this.provider = provider;
		this.modelId = modelId;
		this.maxImagesPerCall = maxImagesPerCall;
		this.supportsFileInputs = supportsFileInputs;
		this.supportsMaskInputs = supportsMaskInputs;
		this.doGenerate = doGenerate;
	}
};
// src/test/mock-language-model-v3.ts
var MockLanguageModelV3 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", supportedUrls = {}, doGenerate = notImplemented, doStream = notImplemented } = {}) {
		this.specificationVersion = "v3";
		this.doGenerateCalls = [];
		this.doStreamCalls = [];
		this.provider = provider;
		this.modelId = modelId;
		this.doGenerate = async (options) => {
			this.doGenerateCalls.push(options);
			if (typeof doGenerate === "function") return await doGenerate(options);
			else if (Array.isArray(doGenerate)) return doGenerate[this.doGenerateCalls.length - 1];
			else return doGenerate;
		};
		this.doStream = async (options) => {
			this.doStreamCalls.push(options);
			if (typeof doStream === "function") return await doStream(options);
			else if (Array.isArray(doStream)) return doStream[this.doStreamCalls.length - 1];
			else return doStream;
		};
		this._supportedUrls = typeof supportedUrls === "function" ? supportedUrls : async () => await supportedUrls;
	}
	get supportedUrls() {
		return this._supportedUrls();
	}
};
// src/test/mock-language-model-v4.ts
var MockLanguageModelV4 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", supportedUrls = {}, doGenerate = notImplemented, doStream = notImplemented } = {}) {
		this.specificationVersion = "v4";
		this.doGenerateCalls = [];
		this.doStreamCalls = [];
		this.provider = provider;
		this.modelId = modelId;
		this.doGenerate = async (options) => {
			this.doGenerateCalls.push(options);
			if (typeof doGenerate === "function") return await doGenerate(options);
			else if (Array.isArray(doGenerate)) return doGenerate[this.doGenerateCalls.length - 1];
			else return doGenerate;
		};
		this.doStream = async (options) => {
			this.doStreamCalls.push(options);
			if (typeof doStream === "function") return await doStream(options);
			else if (Array.isArray(doStream)) return doStream[this.doStreamCalls.length - 1];
			else return doStream;
		};
		this._supportedUrls = typeof supportedUrls === "function" ? supportedUrls : async () => await supportedUrls;
	}
	get supportedUrls() {
		return this._supportedUrls();
	}
};
// src/test/mock-provider-v3.ts
var MockProviderV3 = class {
	constructor({ languageModels, embeddingModels, imageModels, transcriptionModels, speechModels, rerankingModels } = {}) {
		this.specificationVersion = "v3";
		this.languageModel = (modelId) => {
			if (!languageModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "languageModel"
			});
			return languageModels[modelId];
		};
		this.embeddingModel = (modelId) => {
			if (!embeddingModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "embeddingModel"
			});
			return embeddingModels[modelId];
		};
		this.imageModel = (modelId) => {
			if (!imageModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "imageModel"
			});
			return imageModels[modelId];
		};
		this.transcriptionModel = (modelId) => {
			if (!transcriptionModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "transcriptionModel"
			});
			return transcriptionModels[modelId];
		};
		this.speechModel = (modelId) => {
			if (!speechModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "speechModel"
			});
			return speechModels[modelId];
		};
		this.rerankingModel = (modelId) => {
			if (!rerankingModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "rerankingModel"
			});
			return rerankingModels[modelId];
		};
	}
};
// src/test/mock-provider-v4.ts
var MockProviderV4 = class {
	constructor({ languageModels, embeddingModels, imageModels, transcriptionModels, speechModels, rerankingModels } = {}) {
		this.specificationVersion = "v4";
		this.languageModel = (modelId) => {
			if (!languageModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "languageModel"
			});
			return languageModels[modelId];
		};
		this.embeddingModel = (modelId) => {
			if (!embeddingModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "embeddingModel"
			});
			return embeddingModels[modelId];
		};
		this.imageModel = (modelId) => {
			if (!imageModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "imageModel"
			});
			return imageModels[modelId];
		};
		this.transcriptionModel = (modelId) => {
			if (!transcriptionModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "transcriptionModel"
			});
			return transcriptionModels[modelId];
		};
		this.speechModel = (modelId) => {
			if (!speechModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "speechModel"
			});
			return speechModels[modelId];
		};
		this.rerankingModel = (modelId) => {
			if (!rerankingModels?.[modelId]) throw new NoSuchModelError({
				modelId,
				modelType: "rerankingModel"
			});
			return rerankingModels[modelId];
		};
	}
};
// src/test/mock-speech-model-v3.ts
var MockSpeechModelV3 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", doGenerate = notImplemented } = {}) {
		this.specificationVersion = "v3";
		this.provider = provider;
		this.modelId = modelId;
		this.doGenerate = doGenerate;
	}
};
// src/test/mock-speech-model-v4.ts
var MockSpeechModelV4 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", doGenerate = notImplemented } = {}) {
		this.specificationVersion = "v4";
		this.provider = provider;
		this.modelId = modelId;
		this.doGenerate = doGenerate;
	}
};
// src/test/mock-speech-translation-model-v4.ts
var MockSpeechTranslationModelV4 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", doStream = notImplemented } = {}) {
		this.specificationVersion = "v4";
		this.provider = provider;
		this.modelId = modelId;
		this.doStream = doStream;
	}
};
// src/test/mock-streaming-speech-model-v4.ts
var MockStreamingSpeechModelV4 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", doGenerate = notImplemented, doStream = notImplemented } = {}) {
		this.specificationVersion = "v4";
		this.provider = provider;
		this.modelId = modelId;
		this.doGenerate = doGenerate;
		this.doStream = doStream;
	}
};
// src/test/mock-transcription-model-v3.ts
var MockTranscriptionModelV3 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", doGenerate = notImplemented } = {}) {
		this.specificationVersion = "v3";
		this.provider = provider;
		this.modelId = modelId;
		this.doGenerate = doGenerate;
	}
};
// src/test/mock-transcription-model-v4.ts
var MockTranscriptionModelV4 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", doGenerate = notImplemented, doStream, doGenerateFromUrl } = {}) {
		this.specificationVersion = "v4";
		this.provider = provider;
		this.modelId = modelId;
		this.doGenerate = doGenerate;
		this.doStream = doStream;
		this.doGenerateFromUrl = doGenerateFromUrl;
	}
};
// src/test/mock-reranking-model-v3.ts
var MockRerankingModelV3 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", doRerank = notImplemented } = {}) {
		this.specificationVersion = "v3";
		this.provider = provider;
		this.modelId = modelId;
		this.doRerank = doRerank;
	}
};
// src/test/mock-reranking-model-v4.ts
var MockRerankingModelV4 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", doRerank = notImplemented } = {}) {
		this.specificationVersion = "v4";
		this.provider = provider;
		this.modelId = modelId;
		this.doRerank = doRerank;
	}
};
// src/test/mock-video-model-v3.ts
var MockVideoModelV3 = class {
	constructor({ provider = "mock-provider", modelId = "mock-model-id", maxVideosPerCall = 1, doGenerate = notImplemented } = {}) {
		this.specificationVersion = "v3";
		this.provider = provider;
		this.modelId = modelId;
		this.maxVideosPerCall = maxVideosPerCall;
		this.doGenerate = doGenerate;
	}
};
// src/test/mock-video-model-v4.ts
var MockVideoModelV4 = class {
	constructor(options = {}) {
		this.specificationVersion = "v4";
		this.provider = options.provider ?? "mock-provider";
		this.modelId = options.modelId ?? "mock-model-id";
		this.maxVideosPerCall = options.maxVideosPerCall ?? 1;
		this.doGenerate = "doGenerate" in options ? options.doGenerate : notImplemented;
		this.handleWebhookOption = options.handleWebhookOption;
		this.doStart = options.doStart;
		this.doStatus = options.doStatus;
	}
};
// src/test/mock-values.ts
function mockValues(...values) {
	let counter = 0;
	return () => values[counter++] ?? values[values.length - 1];
}
export { MockImageModelV3 as _, MockRerankingModelV3 as a, MockEmbeddingModelV3 as b, MockStreamingSpeechModelV4 as c, MockSpeechModelV3 as d, MockProviderV4 as f, MockImageModelV4 as g, MockLanguageModelV3 as h, MockRerankingModelV4 as i, MockSpeechTranslationModelV4 as l, MockLanguageModelV4 as m, MockVideoModelV4 as n, MockTranscriptionModelV4 as o, MockProviderV3 as p, MockVideoModelV3 as r, MockTranscriptionModelV3 as s, mockValues as t, MockSpeechModelV4 as u, ExtractionMockModelV4 as v, DecisionMockModelV4 as x, MockEmbeddingModelV4 as y };

//# sourceMappingURL=test-mocks-1c547ab3.js.map