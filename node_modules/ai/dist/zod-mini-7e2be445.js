import { $ as normalizeJsonValue } from "./helpers-a8eda3ea.js";
import { jsonSchema } from "@ai-sdk/provider-utils";
import { NEVER, array, boolean, custom, discriminatedUnion, enum as enum$1, extend, int, literal, looseObject, maximum, minLength, never, nonnegative, number, object, optional, pipe, positive, record, refine, safeParse, startsWith, string, transform, union, unknown } from "zod/v4/mini";
import { safeParseAsync } from "zod/v4";
import { config } from "zod/v4/core";
import en from "zod/v4/locales/en.js";
// src/util/array-until-first-invalid-element.ts
/**
* Creates an array schema that validates its elements in order and stops at
* the first invalid element.
*
* UI messages are untrusted input. `z.array` validates every element and
* reports the issues of all invalid elements, so the memory and time needed to
* reject an input would grow with the number of invalid elements in it.
*/
function arrayUntilFirstInvalidElement(selectElementSchema) {
	return pipe(array(unknown()), transform((elements, context) => {
		const validatedElements = [];
		for (const [index, element] of elements.entries()) {
			const result = safeParse(selectElementSchema(element), element);
			if (!result.success) {
				for (const issue of result.error.issues) context.issues.push({
					...issue,
					path: [index, ...issue.path]
				});
				return NEVER;
			}
			validatedElements.push(result.data);
		}
		return validatedElements;
	}));
}
// src/ui/async-tool-step.ts
/** Only text acknowledgements belong here. Final outputs stay on the tool UI part. */
function asyncToolStepFields(providerMetadataSchema) {
	const runningResult = object({
		type: literal("tool-result"),
		toolCallId: string(),
		toolName: string(),
		output: object({
			type: literal("text"),
			value: string()
		}),
		providerOptions: optional(providerMetadataSchema)
	});
	const id = string();
	return {
		runningToolResults: optional(arrayUntilFirstInvalidElement(() => runningResult)),
		lateToolCallIds: optional(arrayUntilFirstInvalidElement(() => id))
	};
}
// src/types/citation.ts
/**
* Creates a citation schema that validates the provider metadata of the
* source with the given schema.
*/
function createCitationSchema(providerMetadataSchema) {
	return object({
		source: discriminatedUnion("sourceType", [object({
			type: literal("source"),
			sourceType: literal("url"),
			id: string(),
			url: string(),
			title: optional(string()),
			providerMetadata: optional(providerMetadataSchema)
		}), object({
			type: literal("source"),
			sourceType: literal("document"),
			id: string(),
			mediaType: string(),
			title: string(),
			filename: optional(string()),
			providerMetadata: optional(providerMetadataSchema)
		})]),
		startIndex: optional(number().check(int()).check(nonnegative())),
		endIndex: optional(number().check(int()).check(nonnegative())),
		citedText: optional(string())
	});
}
// src/util/mini-json-value-schemas.ts
/**
* Wraps an internal Zod Mini schema as a validation-only `Schema<T>` without
* pulling in `zodSchema` (which retains `zod3ToJsonSchema` and `toJSONSchema`).
*/
function createMiniValidatorSchema(miniSchema) {
	if (!config().localeError) config(en());
	return jsonSchema(() => {
		throw new Error("JSON Schema conversion is not supported for this internal validator.");
	}, { validate: async (value) => {
		const result = await safeParseAsync(miniSchema, value);
		return result.success ? {
			success: true,
			value: result.data
		} : {
			success: false,
			error: result.error
		};
	} });
}
/**
* Creates Zod Mini schemas for untrusted JSON values, tool metadata, and
* provider metadata using single-pass `normalizeJsonValue` validation.
*
* Unlike a recursive `z.lazy(() => z.union(...))` schema, single-pass
* normalization avoids exponential error blowup, cycle stack overflows, and
* prototype-key issues on untrusted UI messages and stream chunks.
*/
function createMiniJsonValueSchemas() {
	const jsonValueSchema = pipe(unknown(), transform((value, context) => {
		const result = normalizeJsonValue(value);
		if (!result.success) {
			context.issues.push({
				code: "custom",
				message: "Invalid JSON value. Expected null, a string, a finite number, a boolean, an array, or an object.",
				input: value,
				path: result.path
			});
			return NEVER;
		}
		return result.value;
	}));
	const validatedJsonValueSchema = custom();
	return {
		jsonValueSchema,
		toolMetadataSchema: pipe(jsonValueSchema, record(string(), validatedJsonValueSchema)),
		providerMetadataSchema: pipe(jsonValueSchema, record(string(), record(string(), validatedJsonValueSchema)))
	};
}
export { union as A, positive as C, startsWith as D, safeParse as E, string as O, pipe as S, refine as T, never as _, arrayUntilFirstInvalidElement as a, object as b, custom as c, extend as d, int as f, minLength as g, maximum as h, asyncToolStepFields as i, unknown as j, transform as k, discriminatedUnion as l, looseObject as m, createMiniValidatorSchema as n, array as o, literal as p, createCitationSchema as r, boolean as s, createMiniJsonValueSchemas as t, enum$1 as u, nonnegative as v, record as w, optional as x, number as y };

//# sourceMappingURL=zod-mini-7e2be445.js.map