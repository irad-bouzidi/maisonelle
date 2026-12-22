import { z } from "@/lib/zod";

const PHONE = /^\+?[\d\s().-]{8,20}$/;

export const customerSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .regex(PHONE, "Please enter a valid phone number")
    .refine((v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 8 && digits <= 15;
    }, "Please enter a valid phone number"),
  city: z.string().trim().min(2, "Please enter your city or governorate").max(60),
  address: z.string().trim().min(5, "Please enter your delivery address").max(200),
  preferredDate: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Please choose a valid date")
    .default(""),
  note: z.string().trim().max(500, "Maximum 500 characters").default(""),
  consent: z.literal(true, { error: "Please accept the terms and privacy policy" }),
});

export type CustomerDetails = z.infer<typeof customerSchema>;
export type CustomerFormValues = Omit<CustomerDetails, "consent"> & { consent: boolean };

export const emptyCustomer: CustomerFormValues = {
  fullName: "",
  phone: "",
  city: "",
  address: "",
  preferredDate: "",
  note: "",
  consent: false,
};

export function validateCustomer(values: CustomerFormValues): Record<string, string> {
  const result = customerSchema.safeParse(values);
  if (result.success) return {};
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) errors[String(issue.path[0])] ??= issue.message;
  return errors;
}
