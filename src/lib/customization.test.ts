import { describe, expect, it } from "vitest";
import type { CustomizationField } from "@/types/product";
import {
  customizationPriceDelta,
  fromCartCustomization,
  toCartCustomization,
  validateCustomization,
} from "./customization";

const fields: CustomizationField[] = [
  { id: "names", label: "Names", type: "text", required: true, maxLength: 10 },
  { id: "date", label: "Date", type: "date", required: true },
  {
    id: "shape",
    label: "Shape",
    type: "select",
    required: true,
    options: [
      { value: "round", label: "Round" },
      { value: "heart", label: "Heart", priceDelta: 10 },
    ],
  },
  { id: "message", label: "Message", type: "textarea", required: false },
];

describe("customization", () => {
  it("requires required fields and enforces maxLength", () => {
    const errors = validateCustomization(fields, { names: "A very long name" });
    expect(Object.keys(errors).sort()).toEqual(["date", "names", "shape"]);
    expect(errors.names).toMatch(/Maximum 10/);
  });

  it("is valid when required fields are filled", () => {
    expect(
      validateCustomization(fields, { names: "Sara", date: "2027-02-14", shape: "heart" }),
    ).toEqual({});
  });

  it("converts to cart snapshots and back", () => {
    const values = { names: "Sara", date: "2027-02-14", shape: "heart", message: "" };
    const cart = toCartCustomization(fields, values);
    expect(cart).toEqual([
      { fieldId: "names", label: "Names", value: "Sara" },
      { fieldId: "date", label: "Date", value: "14/02/2027" },
      { fieldId: "shape", label: "Shape", value: "Heart", priceDelta: 10 },
    ]);
    expect(fromCartCustomization(fields, cart)).toEqual({
      names: "Sara",
      date: "2027-02-14",
      shape: "heart",
    });
    expect(customizationPriceDelta(fields, values)).toBe(10);
  });
});
