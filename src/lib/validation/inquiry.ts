import { z } from 'zod';

export const projectTypes = ['newBrand', 'addLine', 'spaHotel', 'distribution', 'custom', 'samples'] as const;
export const collectionKeys = ['face', 'body', 'hair', 'oils', 'hammam', 'powders'] as const;
export const quantityKeys = ['q1', 'q2', 'q3', 'q4', 'unsure'] as const;

/** Error messages are codes; the UI maps them to the visitor's language. */
export const inquirySchema = z.object({
  name: z.string({ error: 'required' }).trim().min(2, 'required').max(120, 'tooLong'),
  company: z.string().trim().max(160, 'tooLong').optional().or(z.literal('')),
  email: z.string({ error: 'required' }).trim().min(1, 'required').max(200, 'tooLong').email('email'),
  phone: z.string().trim().max(40, 'tooLong').optional().or(z.literal('')),
  country: z.string({ error: 'required' }).trim().min(2, 'required').max(80, 'tooLong'),
  projectType: z.enum(projectTypes, { message: 'required' }),
  collections: z.array(z.enum(collectionKeys), { error: 'collections' }).min(1, 'collections'),
  quantity: z.enum(quantityKeys, { message: 'required' }),
  packaging: z.string().trim().max(500, 'tooLong').optional().or(z.literal('')),
  message: z.string({ error: 'required' }).trim().min(20, 'tooShort').max(4000, 'tooLong'),
  consent: z.literal(true, { message: 'consent' }),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type FieldErrors = Partial<Record<keyof InquiryInput, string>>;

export function validateInquiry(data: unknown): { ok: true; data: InquiryInput } | { ok: false; errors: FieldErrors } {
  const r = inquirySchema.safeParse(data);
  if (r.success) return { ok: true, data: r.data };
  const errors: FieldErrors = {};
  for (const issue of r.error.issues) {
    const k = issue.path[0] as keyof InquiryInput;
    if (k && !errors[k]) errors[k] = issue.message;
  }
  return { ok: false, errors };
}
