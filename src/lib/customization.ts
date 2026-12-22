import { z } from "@/lib/zod";
import type { CartCustomization } from "@/types/cart";
import type { CustomizationField } from "@/types/product";

export type CustomizationValues = Record<string, string>;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Builds a zod schema for a product's customization fields. */
export function buildCustomizationSchema(fields: CustomizationField[]) {
  const shape: Record<string, z.ZodType<string>> = {};
  for (const field of fields) {
    let schema = z.string().trim();
    if (field.maxLength) {
      schema = schema.max(field.maxLength, `Maximum ${field.maxLength} characters`);
    }
    if (field.type === "date") {
      schema = schema.refine((v) => v === "" || ISO_DATE.test(v), "Please choose a valid date");
    }
    if (field.options?.length) {
      const allowed = new Set(field.options.map((o) => o.value));
      schema = schema.refine((v) => v === "" || allowed.has(v), "Please choose an option");
    }
    shape[field.id] = field.required
      ? schema.min(
          1,
          field.type === "select" || field.type === "color"
            ? "Please choose an option"
            : "This field is required",
        )
      : schema;
  }
  return z.object(shape);
}

/** Returns field id → first error message (empty object when valid). */
export function validateCustomization(
  fields: CustomizationField[],
  values: CustomizationValues,
): Record<string, string> {
  const withDefaults = Object.fromEntries(fields.map((f) => [f.id, values[f.id] ?? ""]));
  const result = buildCustomizationSchema(fields).safeParse(withDefaults);
  if (result.success) return {};
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0]);
    errors[key] ??= issue.message;
  }
  return errors;
}

export function formatDateValue(iso: string): string {
  if (!ISO_DATE.test(iso)) return iso;
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function parseDateValue(display: string): string {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(display);
  return match ? `${match[3]}-${match[2]}-${match[1]}` : display;
}

/** Converts form values into cart customization snapshots (labels, deltas). */
export function toCartCustomization(
  fields: CustomizationField[],
  values: CustomizationValues,
): CartCustomization[] {
  const result: CartCustomization[] = [];
  for (const field of fields) {
    const raw = (values[field.id] ?? "").trim();
    if (!raw) continue;
    if (field.options?.length) {
      const option = field.options.find((o) => o.value === raw);
      if (!option) continue;
      result.push({
        fieldId: field.id,
        label: field.label,
        value: option.label,
        ...(option.priceDelta ? { priceDelta: option.priceDelta } : {}),
      });
    } else {
      result.push({
        fieldId: field.id,
        label: field.label,
        value: field.type === "date" ? formatDateValue(raw) : raw,
      });
    }
  }
  return result;
}

/** Reverse of `toCartCustomization`, used to prefill the form when editing a cart line. */
export function fromCartCustomization(
  fields: CustomizationField[],
  customization: CartCustomization[],
): CustomizationValues {
  const values: CustomizationValues = {};
  for (const item of customization) {
    const field = fields.find((f) => f.id === item.fieldId);
    if (!field) continue;
    if (field.options?.length) {
      const option = field.options.find((o) => o.label === item.value);
      if (option) values[field.id] = option.value;
    } else {
      values[field.id] = field.type === "date" ? parseDateValue(item.value) : item.value;
    }
  }
  return values;
}

export function customizationPriceDelta(
  fields: CustomizationField[],
  values: CustomizationValues,
): number {
  return toCartCustomization(fields, values).reduce((sum, c) => sum + (c.priceDelta ?? 0), 0);
}
