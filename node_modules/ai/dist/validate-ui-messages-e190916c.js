import { D as startsWith, O as string, _ as never, a as arrayUntilFirstInvalidElement, b as object, d as extend, g as minLength, i as asyncToolStepFields, j as unknown, l as discriminatedUnion, n as createMiniValidatorSchema, p as literal, r as createCitationSchema, s as boolean, t as createMiniJsonValueSchemas, u as enum$1, w as record, x as optional } from "./zod-mini-7e2be445.js";
import { TypeValidationError } from "@ai-sdk/provider";
import { lazySchema, safeValidateTypes, validateTypes } from "@ai-sdk/provider-utils";
import { Tn as InvalidArgumentError, rt as isDeepEqualData, yt as getOwn } from "./helpers-a8eda3ea.js";
import { i as warnIfUIMessageHasDeprecatedRawInput, o as markToolPartAsUnavailable } from "./ui-runtime-4cc5f018.js";
// src/ui/validate-ui-messages.ts
function isEmptyObject(value) {
	return value != null && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === 0;
}
function asDynamicToolPart(toolPart) {
	const { type, ...part } = toolPart;
	return markToolPartAsUnavailable({
		...part,
		type: "dynamic-tool",
		toolName: type.slice(5)
	});
}
function getToolPartInputSchemaInput(toolPart) {
	return toolPart.approval != null && Object.prototype.hasOwnProperty.call(toolPart.approval, "inputSchemaInput") ? { value: toolPart.approval.inputSchemaInput } : void 0;
}
const uiMessagesSchema = lazySchema(() => {
	const { toolMetadataSchema, providerMetadataSchema } = createMiniJsonValueSchemas();
	const providerReferenceSchema = record(string(), string());
	const uiCitationSchema = createCitationSchema(providerMetadataSchema);
	const approvalRequestedSchema = object({
		id: string(),
		approved: optional(never()),
		descriptor: optional(unknown()),
		requestReason: optional(string()),
		reason: optional(never()),
		isAutomatic: optional(boolean()),
		signature: optional(string()),
		inputSchemaInput: optional(unknown())
	});
	const approvalRespondedSchema = extend(approvalRequestedSchema, {
		approved: boolean(),
		reason: optional(string())
	});
	const approvalGrantedSchema = extend(approvalRespondedSchema, { approved: literal(true) });
	const approvalDeniedSchema = extend(approvalRespondedSchema, { approved: literal(false) });
	const filePartSchema = object({
		type: literal("file"),
		mediaType: string(),
		filename: optional(string()),
		url: string(),
		providerReference: optional(providerReferenceSchema),
		providerMetadata: optional(providerMetadataSchema)
	});
	const steeringMessagePartSchema = discriminatedUnion("type", [object({
		type: literal("text"),
		text: string(),
		providerMetadata: optional(providerMetadataSchema)
	}), filePartSchema]);
	const invalidPartTypeMessage = "Invalid UI message part type. Expected a known part type (for example \"text\" or \"dynamic-tool\") or a type starting with \"data-\" or \"tool-\".";
	const staticPartSchema = discriminatedUnion("type", [
		object({
			type: literal("text"),
			text: string(),
			citations: optional(arrayUntilFirstInvalidElement(() => uiCitationSchema)),
			state: optional(enum$1(["streaming", "done"])),
			providerMetadata: optional(providerMetadataSchema)
		}),
		object({
			type: literal("reasoning"),
			id: optional(string()),
			text: string(),
			state: optional(enum$1(["streaming", "done"])),
			providerMetadata: optional(providerMetadataSchema)
		}),
		object({
			type: literal("custom"),
			kind: string(),
			providerMetadata: optional(providerMetadataSchema)
		}),
		object({
			type: literal("source-url"),
			sourceId: string(),
			url: string(),
			title: optional(string()),
			providerMetadata: optional(providerMetadataSchema)
		}),
		object({
			type: literal("source-document"),
			sourceId: string(),
			mediaType: string(),
			title: string(),
			filename: optional(string()),
			providerMetadata: optional(providerMetadataSchema)
		}),
		filePartSchema,
		object({
			type: literal("reasoning-file"),
			mediaType: string(),
			url: string(),
			providerMetadata: optional(providerMetadataSchema)
		}),
		object({
			type: literal("steering-message"),
			id: string(),
			parts: arrayUntilFirstInvalidElement(() => steeringMessagePartSchema)
		}),
		object({
			type: literal("step-start"),
			...asyncToolStepFields(providerMetadataSchema)
		})
	], { error: (issue) => issue.code === "invalid_union" ? invalidPartTypeMessage : void 0 });
	const dataPartSchema = object({
		type: string().check(startsWith("data-")),
		id: optional(string()),
		data: unknown()
	});
	const createToolPartSchema = (identityFields) => {
		const commonFields = {
			...identityFields,
			toolCallId: string(),
			title: optional(string()),
			toolMetadata: optional(toolMetadataSchema),
			providerExecuted: optional(boolean()),
			callProviderMetadata: optional(providerMetadataSchema)
		};
		return discriminatedUnion("state", [
			object({
				...commonFields,
				state: literal("input-streaming"),
				input: optional(unknown()),
				rawInput: optional(string()),
				inputEncoding: optional(enum$1(["json", "text"])),
				output: optional(never()),
				errorText: optional(never()),
				approval: optional(never())
			}),
			object({
				...commonFields,
				state: literal("input-available"),
				input: unknown(),
				output: optional(never()),
				errorText: optional(never()),
				approval: optional(never())
			}),
			object({
				...commonFields,
				state: literal("approval-requested"),
				input: unknown(),
				output: optional(never()),
				errorText: optional(never()),
				approval: approvalRequestedSchema
			}),
			object({
				...commonFields,
				state: literal("approval-responded"),
				input: unknown(),
				output: optional(never()),
				errorText: optional(never()),
				approval: approvalRespondedSchema
			}),
			object({
				...commonFields,
				state: literal("output-available"),
				input: unknown(),
				output: unknown(),
				errorText: optional(never()),
				resultProviderMetadata: optional(providerMetadataSchema),
				preliminary: optional(boolean()),
				approval: optional(approvalGrantedSchema)
			}),
			object({
				...commonFields,
				state: literal("output-error"),
				input: optional(unknown()),
				rawInput: optional(unknown()),
				output: optional(never()),
				errorText: string(),
				resultProviderMetadata: optional(providerMetadataSchema),
				approval: optional(approvalGrantedSchema)
			}),
			object({
				...commonFields,
				state: literal("output-denied"),
				input: unknown(),
				output: optional(never()),
				errorText: optional(never()),
				approval: approvalDeniedSchema
			})
		]);
	};
	const dynamicToolPartSchema = createToolPartSchema({
		type: literal("dynamic-tool"),
		dynamic: optional(literal(false)),
		toolName: string()
	});
	const toolPartSchema = createToolPartSchema({ type: string().check(startsWith("tool-")) });
	const messageSchema = object({
		id: string(),
		role: enum$1([
			"system",
			"user",
			"assistant"
		]),
		metadata: optional(unknown()),
		parts: arrayUntilFirstInvalidElement((part) => {
			const type = part?.type;
			if (typeof type === "string") {
				if (type.startsWith("data-")) return dataPartSchema;
				if (type.startsWith("tool-")) return toolPartSchema;
				if (type === "dynamic-tool") return dynamicToolPartSchema;
			}
			return staticPartSchema;
		})
	}).check((context) => {
		const message = context.value;
		if (message.role !== "assistant" && message.parts.length === 0) context.issues.push({
			continue: true,
			origin: "array",
			code: "too_small",
			minimum: 1,
			inclusive: true,
			input: message.parts,
			path: ["parts"],
			message: "Message must contain at least one part"
		});
	});
	return createMiniValidatorSchema(arrayUntilFirstInvalidElement(() => messageSchema).check(minLength(1, "Messages array must not be empty")));
});
async function safeValidateUIMessagesInternal({ messages, metadataSchema, dataSchemas, tools, experimental_refineToolInput }, { convertMissingTerminalToolsToDynamic }) {
	try {
		if (messages == null) return {
			success: false,
			error: new InvalidArgumentError({
				parameter: "messages",
				value: messages,
				message: "messages parameter must be provided"
			})
		};
		const validatedMessages = await validateTypes({
			value: messages,
			schema: uiMessagesSchema
		});
		warnIfUIMessageHasDeprecatedRawInput(validatedMessages);
		if (metadataSchema) for (const [msgIdx, message] of validatedMessages.entries()) message.metadata = await validateTypes({
			value: message.metadata,
			schema: metadataSchema,
			context: {
				field: `messages[${msgIdx}].metadata`,
				entityId: message.id
			}
		});
		const shouldValidateToolParts = tools != null || convertMissingTerminalToolsToDynamic;
		if (dataSchemas || shouldValidateToolParts) for (const [msgIdx, message] of validatedMessages.entries()) for (const [partIdx, part] of message.parts.entries()) {
			if (dataSchemas && part.type.startsWith("data-")) {
				const dataPart = part;
				const dataName = dataPart.type.slice(5);
				const dataSchema = dataSchemas[dataName];
				if (!dataSchema) return {
					success: false,
					error: new TypeValidationError({
						value: dataPart.data,
						cause: `No data schema found for data part ${dataName}`,
						context: {
							field: `messages[${msgIdx}].parts[${partIdx}].data`,
							entityName: dataName,
							entityId: dataPart.id
						}
					})
				};
				dataPart.data = await validateTypes({
					value: dataPart.data,
					schema: dataSchema,
					context: {
						field: `messages[${msgIdx}].parts[${partIdx}].data`,
						entityName: dataName,
						entityId: dataPart.id
					}
				});
			}
			if (shouldValidateToolParts && part.type.startsWith("tool-")) {
				const toolPart = part;
				const toolName = toolPart.type.slice(5);
				const tool = tools == null ? void 0 : getOwn(tools, toolName);
				const isTerminal = toolPart.state === "output-available" || toolPart.state === "output-error" || toolPart.state === "output-denied";
				if (!tool && isTerminal) {
					if (tools != null || convertMissingTerminalToolsToDynamic) message.parts[partIdx] = asDynamicToolPart(toolPart);
					continue;
				}
				if (!tool) return {
					success: false,
					error: new TypeValidationError({
						value: toolPart.input,
						cause: `No tool schema found for tool part ${toolName}`,
						context: {
							field: `messages[${msgIdx}].parts[${partIdx}].input`,
							entityName: toolName,
							entityId: toolPart.toolCallId
						}
					})
				};
				const inputValidationContext = {
					field: `messages[${msgIdx}].parts[${partIdx}].input`,
					entityName: toolName,
					entityId: toolPart.toolCallId
				};
				const inputSchemaInput = getToolPartInputSchemaInput(toolPart);
				const inputToValidate = inputSchemaInput == null ? toolPart.input : inputSchemaInput.value;
				let convertToDynamic = false;
				if (toolPart.state !== "input-streaming" && (toolPart.state !== "output-error" || inputSchemaInput != null || toolPart.input !== void 0)) {
					const result = await safeValidateTypes({
						value: inputToValidate,
						schema: tool.inputSchema,
						context: inputValidationContext
					});
					let inputError;
					if (!result.success) inputError = result.error;
					else if (inputSchemaInput != null) try {
						const refine = getOwn(experimental_refineToolInput, toolName);
						const reconstructedInput = refine == null ? result.value : await refine(result.value);
						if (!isDeepEqualData(reconstructedInput, toolPart.input)) inputError = new TypeValidationError({
							value: toolPart.input,
							cause: "Tool input does not match the output reconstructed from inputSchemaInput.",
							context: inputValidationContext
						});
					} catch (error) {
						inputError = new TypeValidationError({
							value: inputToValidate,
							cause: error,
							context: inputValidationContext
						});
					}
					if (inputError != null) {
						if (toolPart.state === "output-error" || toolPart.state === "output-available" && isEmptyObject(toolPart.input)) convertToDynamic = true;
						else throw inputError;
					}
				}
				if (toolPart.state === "output-available" && tool.outputSchema) await validateTypes({
					value: toolPart.output,
					schema: tool.outputSchema,
					context: {
						field: `messages[${msgIdx}].parts[${partIdx}].output`,
						entityName: toolName,
						entityId: toolPart.toolCallId
					}
				});
				if (convertToDynamic) message.parts[partIdx] = asDynamicToolPart(toolPart);
			}
		}
		return {
			success: true,
			data: validatedMessages
		};
	} catch (error) {
		return {
			success: false,
			error
		};
	}
}
/**
* Validates a list of UI messages like `validateUIMessages`,
* but instead of throwing it returns `{ success: true, data }`
* or `{ success: false, error }`.
*/
async function safeValidateUIMessages(options) {
	return safeValidateUIMessagesInternal(options, { convertMissingTerminalToolsToDynamic: false });
}
/**
* Validates a list of UI messages.
*
* Metadata, data parts, and generic tool call structures are only validated if
* the corresponding schemas are provided. Otherwise, they are assumed to be
* valid.
*/
async function validateUIMessages(options) {
	const response = await safeValidateUIMessages(options);
	if (!response.success) throw response.error;
	return response.data;
}
async function validateUIMessagesForAgent(options) {
	const response = await safeValidateUIMessagesInternal(options, { convertMissingTerminalToolsToDynamic: true });
	if (!response.success) throw response.error;
	return response.data;
}
export { validateUIMessages as n, validateUIMessagesForAgent as r, safeValidateUIMessages as t };

//# sourceMappingURL=validate-ui-messages-e190916c.js.map