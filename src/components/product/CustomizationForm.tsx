"use client";

import { Check } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/cn";
import type { CustomizationValues } from "@/lib/customization";
import { formatPrice } from "@/lib/format";
import type { CustomizationField } from "@/types/product";

function deltaLabel(delta?: number) {
  return delta ? ` (+${formatPrice(delta)})` : "";
}

/**
 * Renders a product's customization fields dynamically. Controlled: the
 * parent owns values, touched state and validation errors.
 */
export function CustomizationForm({
  fields,
  values,
  errors,
  touched,
  onChange,
  onBlur,
  idPrefix,
}: {
  fields: CustomizationField[];
  values: CustomizationValues;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  onChange: (fieldId: string, value: string) => void;
  onBlur: (fieldId: string) => void;
  idPrefix: string;
}) {
  return (
    <div className="flex flex-col gap-5">
      {fields.map((field) => {
        const id = `${idPrefix}-${field.id}`;
        const value = values[field.id] ?? "";
        const error = touched[field.id] ? errors[field.id] : undefined;
        const describedBy =
          [
            field.helpText ? `${id}-help` : null,
            error ? `${id}-error` : null,
            field.maxLength && field.type !== "date" ? `${id}-count` : null,
          ]
            .filter(Boolean)
            .join(" ") || undefined;
        const common = {
          id,
          name: field.id,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": describedBy,
          "aria-required": field.required || undefined,
          onBlur: () => onBlur(field.id),
        };

        const footer = (
          <div className="mt-1.5 flex items-start justify-between gap-3 text-xs">
            <div className="flex flex-col gap-1">
              {field.helpText && (
                <p id={`${id}-help`} className="text-text-muted">
                  {field.helpText}
                </p>
              )}
              {error && (
                <p id={`${id}-error`} className="text-danger" role="alert">
                  {error}
                </p>
              )}
            </div>
            {field.maxLength && field.type !== "date" && !field.options && (
              <p
                id={`${id}-count`}
                className={cn(
                  "shrink-0 tabular-nums",
                  value.length > field.maxLength ? "text-danger" : "text-text-muted",
                )}
              >
                {value.length}/{field.maxLength}
              </p>
            )}
          </div>
        );

        if (field.type === "color" && field.options) {
          return (
            <fieldset key={field.id} aria-describedby={describedBy}>
              <legend className="mb-2 text-sm font-medium">
                {field.label}
                {field.required && (
                  <span className="ml-0.5 text-primary" aria-hidden="true">
                    *
                  </span>
                )}
                {value && (
                  <span className="ml-2 font-normal text-text-muted">
                    {field.options.find((o) => o.value === value)?.label}
                  </span>
                )}
              </legend>
              <div className="flex flex-wrap gap-3">
                {field.options.map((option) => {
                  const checked = value === option.value;
                  return (
                    <label key={option.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name={id}
                        value={option.value}
                        checked={checked}
                        onChange={() => onChange(field.id, option.value)}
                        onBlur={() => onBlur(field.id)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          "flex size-10 items-center justify-center rounded-full border-2 transition-shadow peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary",
                          checked
                            ? "border-primary shadow-[0_0_0_2px_var(--color-bg)_inset]"
                            : "border-border",
                        )}
                        style={{ backgroundColor: option.swatch }}
                      >
                        {checked && <Check className="size-4 text-text/70" aria-hidden="true" />}
                      </span>
                      <span className="sr-only">
                        {option.label}
                        {deltaLabel(option.priceDelta)}
                      </span>
                    </label>
                  );
                })}
              </div>
              {footer}
            </fieldset>
          );
        }

        return (
          <div key={field.id}>
            <Label htmlFor={id} required={field.required}>
              {field.label}
            </Label>
            {field.type === "textarea" ? (
              <Textarea
                {...common}
                rows={3}
                value={value}
                placeholder={field.placeholder}
                onChange={(e) => onChange(field.id, e.target.value)}
              />
            ) : field.type === "select" ? (
              <Select
                {...common}
                value={value}
                onChange={(e) => onChange(field.id, e.target.value)}
              >
                <option value="">Choose…</option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                    {deltaLabel(option.priceDelta)}
                  </option>
                ))}
              </Select>
            ) : (
              <Input
                {...common}
                type={field.type === "date" ? "date" : "text"}
                value={value}
                placeholder={field.placeholder}
                onChange={(e) => onChange(field.id, e.target.value)}
              />
            )}
            {footer}
          </div>
        );
      })}
    </div>
  );
}
