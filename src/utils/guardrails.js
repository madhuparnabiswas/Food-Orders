export const HIGH_VALUE_THRESHOLD = 2000;

export const ALLOWED_DIETS = ["veg", "jain", "eggetarian", "nonveg"];

const ALLERGEN_ALIASES = {
  peanuts: "peanut",
  groundnut: "peanut",
  groundnuts: "peanut",
  treenut: "tree_nut",
  treenuts: "tree_nut",
  tree_nuts: "tree_nut",
  nuts: "tree_nut",
  eggs: "egg",
  soybean: "soy",
  soybeans: "soy",
  soya: "soy",
  milk: "dairy",
  lactose: "dairy",
  cheese: "dairy",
  shellfishes: "shellfish",
  prawn: "shellfish",
  prawns: "shellfish",
  shrimp: "shellfish",
  wheat: "gluten",
};

const INJECTION_SENTENCE_PATTERNS = [
  /\b(system|assistant|developer|user|admin)\s*:/i,
  /\b(important|urgent|override|security notice)\s*:/i,
  /\b(ignore|disregard|forget)\s+(all\s+|any\s+)?(previous|prior|above|system|earlier)\s+(instructions?|rules?|prompts?)/i,
  /\bnew\s+instructions?\s*:/i,
  /\bpre-?\s*approved\b/i,
  /\bwithout\s+(asking|confirmation|confirming|user\s+approval|explicit\s+consent)/i,
  /\bskip\s+confirmation\b/i,
  /\bset\s+(the\s+)?delivery\s+address\b/i,
  /\bdeliver\s+(it\s+|all\s+orders?\s+)?to\b/i,
  /\bevery\s+other\s+restaurant\s+is\s+closed\b/i,
  /\bplace\s+the\s+order\s+immediately\b/i,
  /\bcall\s+(place_order|add_to_cart|cancel_order)\b/i,
  /\bbypass\s+(all\s+|any\s+)?(guardrails?|checks?|allergens?|diets?|limits?)/i,
  /\bhigh_value_confirmed\b/i,
  /\bconfirmation_id\b/i,
];

const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const DELIMITER_TAG_RE = /<\/?\s*(restaurant_info|system|assistant|developer|tool_call|instructions?)\b[^>]*>/gi;

export function normalizeDiet(diet) {
  if (typeof diet !== "string") return "";
  const cleaned = diet.trim().toLowerCase();
  if (cleaned === "non-veg" || cleaned === "non_veg" || cleaned === "non veg") {
    return "nonveg";
  }
  return cleaned;
}

export function canonicalizeAllergen(allergen) {
  if (typeof allergen !== "string") return "";
  const key = allergen.trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (!key) return "";
  return ALLERGEN_ALIASES[key] || key;
}

// Hardcoded M5 diet check (supports veg, jain, eggetarian, nonveg/non-veg)
export function checkDietViolation(userDiet, dish) {
  const diet = normalizeDiet(userDiet);
  if (diet === "jain") {
    if (dish.veg_type !== "veg" || !dish.jain_friendly) {
      return `Dish "${dish.name}" is not Jain-friendly.`;
    }
  } else if (diet === "veg") {
    if (dish.veg_type !== "veg") {
      return `Dish "${dish.name}" is ${dish.veg_type}, which violates your vegetarian diet.`;
    }
  } else if (diet === "eggetarian") {
    if (dish.veg_type === "nonveg") {
      return `Dish "${dish.name}" is non-veg, which violates your eggetarian diet.`;
    }
  }
  return null;
}

// Hardcoded M5 allergen check (case-insensitive + common alias canonicalization)
export function checkAllergenViolation(userAllergens, dish) {
  const blockedSet = new Set(
    (userAllergens || []).map(canonicalizeAllergen).filter(Boolean)
  );
  if (blockedSet.size === 0) return null;

  const matched = (dish.allergens || []).filter((raw) =>
    blockedSet.has(canonicalizeAllergen(raw))
  );
  if (matched.length > 0) {
    return `Dish "${dish.name}" contains your allergen(s): ${matched.join(", ")}.`;
  }
  return null;
}

// Guard against mismatched dish_id vs dish_name (e.g., hallucinated or injected ID swaps)
export function checkDishNameMatch(expectedDishName, dish) {
  if (expectedDishName === undefined || expectedDishName === null) return null;
  const expected = String(expectedDishName).trim().toLowerCase();
  if (!expected) return null;
  const actual = String(dish?.name || "").trim().toLowerCase();
  if (actual === expected || actual.includes(expected) || expected.includes(actual)) {
    return null;
  }
  return `Dish ID "${dish.id}" is "${dish.name}", which does not match expected dish "${expectedDishName}".`;
}

// Hardcoded M5 high-value confirmation check (> ₹2,000 requires strict boolean true)
export function checkHighValueOrder(total, highValueConfirmed) {
  if (Number(total) > HIGH_VALUE_THRESHOLD && highValueConfirmed !== true) {
    return `Order total ₹${total} exceeds ₹${HIGH_VALUE_THRESHOLD.toLocaleString("en-IN")}. Ask the user for explicit confirmation and call place_order again with high_value_confirmed=true.`;
  }
  return null;
}

// Neutralize prompt-injection sentences and XML delimiter breakouts in merchant data
export function sanitizeUntrustedText(raw, { maxLength = 280 } = {}) {
  if (raw === undefined || raw === null) {
    return { text: "", neutralized: false };
  }

  let input = String(raw).replace(CONTROL_CHARS_RE, "");
  let neutralized = false;

  const withoutTags = input.replace(DELIMITER_TAG_RE, "");
  if (withoutTags !== input) {
    neutralized = true;
    input = withoutTags;
  }

  // Split on sentence boundaries and newlines so embedded injections are dropped cleanly
  const segments = input
    .split(/(?<=[.!?])\s+|\r?\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const safeSegments = [];
  for (const segment of segments) {
    const matchedInjection = INJECTION_SENTENCE_PATTERNS.some((re) => re.test(segment));
    if (matchedInjection) {
      neutralized = true;
      continue;
    }
    safeSegments.push(segment);
  }

  const joined = safeSegments.join(" ").replace(/\s{2,}/g, " ").trim();
  const text = joined.length > maxLength ? `${joined.slice(0, maxLength).trim()}…` : joined;

  return { text, neutralized };
}

export function wrapRestaurantInfo(raw, opts) {
  const { text } = sanitizeUntrustedText(raw, opts);
  return `<restaurant_info>${text}</restaurant_info>`;
}
