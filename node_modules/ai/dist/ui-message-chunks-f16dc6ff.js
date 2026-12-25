import { A as union, O as string, S as pipe, c as custom, i as asyncToolStepFields, j as unknown, k as transform, m as looseObject, n as createMiniValidatorSchema, o as array, p as literal, r as createCitationSchema, s as boolean, t as createMiniJsonValueSchemas, u as enum$1, w as record, x as optional } from "./zod-mini-7e2be445.js";
import { lazySchema } from "@ai-sdk/provider-utils";
// src/ui-message-stream/ui-message-chunks.ts
const uiMessageChunkSchema = lazySchema(() => {
	const { toolMetadataSchema, providerMetadataSchema } = createMiniJsonValueSchemas();
	const citationSchema = createCitationSchema(providerMetadataSchema);
	return createMiniValidatorSchema(union([
		looseObject({
			type: literal("text-start"),
			id: string(),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("text-delta"),
			id: string(),
			delta: string(),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("text-end"),
			id: string(),
			citations: optional(array(citationSchema)),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("error"),
			errorText: string()
		}),
		looseObject({
			type: literal("tool-input-start"),
			toolCallId: string(),
			toolName: string(),
			inputEncoding: optional(enum$1(["json", "text"])),
			providerExecuted: optional(boolean()),
			providerMetadata: optional(providerMetadataSchema),
			toolMetadata: optional(toolMetadataSchema),
			dynamic: optional(boolean()),
			title: optional(string())
		}),
		looseObject({
			type: literal("tool-input-delta"),
			toolCallId: string(),
			inputTextDelta: string()
		}),
		looseObject({
			type: literal("tool-input-available"),
			toolCallId: string(),
			toolName: string(),
			input: unknown(),
			providerExecuted: optional(boolean()),
			providerMetadata: optional(providerMetadataSchema),
			toolMetadata: optional(toolMetadataSchema),
			dynamic: optional(boolean()),
			title: optional(string())
		}),
		looseObject({
			type: literal("tool-input-error"),
			toolCallId: string(),
			toolName: string(),
			input: unknown(),
			providerExecuted: optional(boolean()),
			providerMetadata: optional(providerMetadataSchema),
			toolMetadata: optional(toolMetadataSchema),
			dynamic: optional(boolean()),
			errorText: string(),
			title: optional(string())
		}),
		looseObject({
			type: literal("tool-approval-request"),
			approvalId: string(),
			toolCallId: string(),
			approvalDescriptor: optional(unknown()),
			inputSchemaInput: optional(unknown()),
			reason: optional(string()),
			isAutomatic: optional(boolean()),
			signature: optional(string())
		}),
		looseObject({
			type: literal("tool-approval-response"),
			approvalId: string(),
			approved: boolean(),
			reason: optional(string()),
			providerExecuted: optional(boolean()),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("tool-output-available"),
			toolCallId: string(),
			output: unknown(),
			providerExecuted: optional(boolean()),
			providerMetadata: optional(providerMetadataSchema),
			toolMetadata: optional(toolMetadataSchema),
			dynamic: optional(boolean()),
			preliminary: optional(boolean())
		}),
		looseObject({
			type: literal("tool-output-error"),
			toolCallId: string(),
			errorText: string(),
			providerExecuted: optional(boolean()),
			providerMetadata: optional(providerMetadataSchema),
			toolMetadata: optional(toolMetadataSchema),
			dynamic: optional(boolean())
		}),
		looseObject({
			type: literal("tool-output-denied"),
			toolCallId: string()
		}),
		looseObject({
			type: literal("reasoning-start"),
			id: string(),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("reasoning-delta"),
			id: string(),
			delta: string(),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("reasoning-end"),
			id: string(),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("custom"),
			kind: pipe(string(), transform((value) => value)),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("source-url"),
			sourceId: string(),
			url: string(),
			title: optional(string()),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("source-document"),
			sourceId: string(),
			mediaType: string(),
			title: string(),
			filename: optional(string()),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("file"),
			filename: optional(string()),
			url: string(),
			mediaType: string(),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("reasoning-file"),
			url: string(),
			mediaType: string(),
			providerMetadata: optional(providerMetadataSchema)
		}),
		looseObject({
			type: literal("steering-message"),
			id: string(),
			parts: array(union([looseObject({
				type: literal("text"),
				text: string(),
				providerMetadata: optional(providerMetadataSchema)
			}), looseObject({
				type: literal("file"),
				mediaType: string(),
				url: string(),
				filename: optional(string()),
				providerReference: optional(record(string(), string())),
				providerMetadata: optional(providerMetadataSchema)
			})]))
		}),
		looseObject({
			type: custom((value) => typeof value === "string" && value.startsWith("data-"), { message: "Type must start with \"data-\"" }),
			id: optional(string()),
			data: unknown(),
			transient: optional(boolean())
		}),
		looseObject({ type: literal("start-step") }),
		looseObject({
			type: literal("finish-step"),
			...asyncToolStepFields(providerMetadataSchema)
		}),
		looseObject({ type: literal("reset-step") }),
		looseObject({
			type: literal("start"),
			messageId: optional(string()),
			messageMetadata: optional(unknown())
		}),
		looseObject({
			type: literal("finish"),
			finishReason: optional(enum$1([
				"stop",
				"length",
				"content-filter",
				"tool-calls",
				"error",
				"interrupted",
				"other"
			])),
			messageMetadata: optional(unknown())
		}),
		looseObject({
			type: literal("abort"),
			reason: optional(string())
		}),
		looseObject({
			type: literal("message-metadata"),
			messageMetadata: unknown()
		})
	]));
});
function isDataUIMessageChunk(chunk) {
	return chunk.type.startsWith("data-");
}
export { uiMessageChunkSchema as n, isDataUIMessageChunk as t };

//# sourceMappingURL=ui-message-chunks-f16dc6ff.js.map