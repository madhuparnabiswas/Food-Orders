import { array, boolean, custom, discriminatedUnion, instanceof as instanceof$1, lazy, literal, null as null$1, number, object, record, string, union, unknown } from "zod/v4";
import { isArrayBuffer, isBuffer, isUint8Array } from "@ai-sdk/provider-utils";
// src/types/json-value.ts
const jsonValueSchema = lazy(() => union([
	null$1(),
	string(),
	number(),
	boolean(),
	record(string(), jsonValueSchema.optional()),
	array(jsonValueSchema)
]));
// src/types/provider-metadata.ts
const providerMetadataSchema = record(string(), record(string(), jsonValueSchema.optional()));
// src/prompt/content-part.ts
const fileInlineDataSchema = union([
	string(),
	custom(isUint8Array, { message: "Must be a Uint8Array" }),
	custom(isArrayBuffer, { message: "Must be an ArrayBuffer" }),
	custom(isBuffer, { message: "Must be a Buffer" })
]);
const providerReferenceSchema = record(string(), string());
/**
* @internal
*/
const textPartSchema = object({
	type: literal("text"),
	text: string(),
	providerOptions: providerMetadataSchema.optional()
});
/**
* @internal
* @deprecated Use `filePartSchema` with `mediaType: 'image'` instead:
* `{ type: 'file', mediaType: 'image', data: { type: 'data', data } }`.
*/
const imagePartSchema = object({
	type: literal("image"),
	image: union([
		fileInlineDataSchema,
		instanceof$1(URL),
		providerReferenceSchema
	]),
	mediaType: string().optional(),
	providerOptions: providerMetadataSchema.optional()
});
const taggedFileDataSchema = discriminatedUnion("type", [
	object({
		type: literal("data"),
		data: fileInlineDataSchema
	}),
	object({
		type: literal("url"),
		url: instanceof$1(URL)
	}),
	object({
		type: literal("reference"),
		reference: providerReferenceSchema
	}),
	object({
		type: literal("text"),
		text: string()
	})
]);
const taggedReasoningFileDataSchema = discriminatedUnion("type", [object({
	type: literal("data"),
	data: fileInlineDataSchema
}), object({
	type: literal("url"),
	url: instanceof$1(URL)
})]);
/**
* @internal
*/
const filePartSchema = object({
	type: literal("file"),
	data: union([
		taggedFileDataSchema,
		fileInlineDataSchema,
		instanceof$1(URL),
		providerReferenceSchema
	]),
	filename: string().optional(),
	mediaType: string(),
	providerOptions: providerMetadataSchema.optional()
});
/**
* @internal
*/
const reasoningPartSchema = object({
	type: literal("reasoning"),
	text: string(),
	providerOptions: providerMetadataSchema.optional()
});
/**
* @internal
*/
const customPartSchema = object({
	type: literal("custom"),
	kind: string().transform((value) => value),
	providerOptions: providerMetadataSchema.optional()
});
/**
* @internal
*/
const reasoningFilePartSchema = object({
	type: literal("reasoning-file"),
	data: union([
		taggedReasoningFileDataSchema,
		fileInlineDataSchema,
		instanceof$1(URL)
	]),
	mediaType: string(),
	providerOptions: providerMetadataSchema.optional()
});
/**
* @internal
*/
const toolCallPartSchema = object({
	type: literal("tool-call"),
	toolCallId: string(),
	toolName: string(),
	input: unknown(),
	providerOptions: providerMetadataSchema.optional(),
	providerExecuted: boolean().optional()
});
/**
* @internal
*/
const outputSchema = discriminatedUnion("type", [
	object({
		type: literal("text"),
		value: string(),
		providerOptions: providerMetadataSchema.optional()
	}),
	object({
		type: literal("json"),
		value: jsonValueSchema,
		providerOptions: providerMetadataSchema.optional()
	}),
	object({
		type: literal("execution-denied"),
		reason: string().optional(),
		providerOptions: providerMetadataSchema.optional()
	}),
	object({
		type: literal("error-text"),
		value: string(),
		providerOptions: providerMetadataSchema.optional()
	}),
	object({
		type: literal("error-json"),
		value: jsonValueSchema,
		providerOptions: providerMetadataSchema.optional()
	}),
	object({
		type: literal("content"),
		value: array(union([
			object({
				type: literal("text"),
				text: string(),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("file"),
				data: taggedFileDataSchema,
				mediaType: string(),
				filename: string().optional(),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("file-data"),
				data: string(),
				mediaType: string(),
				filename: string().optional(),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("file-url"),
				url: string(),
				mediaType: string().optional(),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("file-id"),
				fileId: union([string(), record(string(), string())]),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("file-reference"),
				providerReference: record(string(), string()),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("image-data"),
				data: string(),
				mediaType: string(),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("image-url"),
				url: string(),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("image-file-id"),
				fileId: union([string(), record(string(), string())]),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("image-file-reference"),
				providerReference: record(string(), string()),
				providerOptions: providerMetadataSchema.optional()
			}),
			object({
				type: literal("custom"),
				providerOptions: providerMetadataSchema.optional()
			})
		]))
	})
]);
/**
* @internal
*/
const toolResultPartSchema = object({
	type: literal("tool-result"),
	toolCallId: string(),
	toolName: string(),
	output: outputSchema,
	providerOptions: providerMetadataSchema.optional()
});
/**
* @internal
*/
const toolApprovalRequestSchema = object({
	type: literal("tool-approval-request"),
	approvalId: string(),
	toolCallId: string(),
	reason: string().optional(),
	isAutomatic: boolean().optional(),
	signature: string().optional(),
	inputSchemaInput: unknown().optional()
});
/**
* @internal
*/
const toolApprovalResponseSchema = object({
	type: literal("tool-approval-response"),
	approvalId: string(),
	approved: boolean(),
	reason: string().optional()
});
// src/prompt/message.ts
const systemModelMessageSchema = object({
	role: literal("system"),
	content: string(),
	providerOptions: providerMetadataSchema.optional(),
	summary: boolean().optional()
});
const userModelMessageSchema = object({
	role: literal("user"),
	content: union([string(), array(union([
		textPartSchema,
		imagePartSchema,
		filePartSchema
	]))]),
	providerOptions: providerMetadataSchema.optional(),
	summary: boolean().optional()
});
const assistantModelMessageSchema = object({
	role: literal("assistant"),
	content: union([string(), array(union([
		textPartSchema,
		customPartSchema,
		filePartSchema,
		reasoningPartSchema,
		reasoningFilePartSchema,
		toolCallPartSchema,
		toolResultPartSchema,
		toolApprovalRequestSchema
	]))]),
	providerOptions: providerMetadataSchema.optional(),
	summary: boolean().optional()
});
const toolModelMessageSchema = object({
	role: literal("tool"),
	content: array(union([toolResultPartSchema, toolApprovalResponseSchema])),
	providerOptions: providerMetadataSchema.optional(),
	summary: boolean().optional()
});
const modelMessageSchema = union([
	systemModelMessageSchema,
	userModelMessageSchema,
	assistantModelMessageSchema,
	toolModelMessageSchema
]);
export { userModelMessageSchema as a, toolModelMessageSchema as i, modelMessageSchema as n, systemModelMessageSchema as r, assistantModelMessageSchema as t };

//# sourceMappingURL=classic-schemas-ecfb4344.js.map