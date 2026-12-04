import { z } from "@/lib/zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1),
  APP_URL: z.string().url().default("http://localhost:3000"),
  SESSION_SECRET: z.string().min(16, "SESSION_SECRET must be at least 16 characters"),
  CRON_SECRET: z.string().min(8).optional(),
  EMAIL_TRANSPORT: z.enum(["smtp", "resend", "console"]).default("smtp"),
  SMTP_HOST: z.string().default("localhost"),
  SMTP_PORT: z.coerce.number().int().default(1025),
  SMTP_SECURE: z
    .string()
    .default("false")
    .transform((v) => v === "true"),
  SMTP_USER: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().default("UPSC Test Series <no-reply@example.com>"),
  PAYMENT_PROVIDER: z.enum(["sandbox", "razorpay", "none"]).default("sandbox"),
  SANDBOX_PAYMENT_SECRET: z.string().optional(),
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional(),
  INVOICE_SELLER_NAME: z.string().default("UPSC Test Series"),
  INVOICE_SELLER_ADDRESS: z.string().default(""),
  INVOICE_SELLER_GSTIN: z.string().optional(),
  CONTACT_EMAIL: z.string().optional(),
  CONTACT_PHONE: z.string().optional(),
  GRIEVANCE_NAME: z.string().optional(),
});

export type Env = z.infer<typeof schema>;

let cached: Env | null = null;

/** Validated server environment. Throws a clear error on misconfiguration. */
export function env(): Env {
  if (cached) return cached;
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Invalid environment configuration: ${issues}`);
  }
  const e = parsed.data;
  if (e.NODE_ENV === "production" && e.PAYMENT_PROVIDER === "sandbox") {
    throw new Error("PAYMENT_PROVIDER=sandbox is not allowed in production");
  }
  if (e.EMAIL_TRANSPORT === "resend" && !e.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is required when EMAIL_TRANSPORT=resend");
  }
  cached = e;
  return e;
}

/** For tests only. */
export function resetEnvCache() {
  cached = null;
}
