import { z } from "@/lib/zod";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "../db";
import { parseOrThrow } from "../errors";
import { audit } from "../audit";

/** Typed, validated admin-configurable settings with safe defaults. */
export const SETTINGS = {
  reminders: z.object({
    enabled: z.boolean().default(true),
    email: z.boolean().default(true),
    defaultLeadHours: z.number().int().min(1).max(168).default(24),
  }),
  examRules: z.object({
    /** Shown on every pre-exam instructions page. */
    integrityNotice: z.string().max(4000).default(""),
    defaultTabSwitchPolicy: z.enum(["TERMINATE", "LOG_ONLY"]).default("TERMINATE"),
  }),
  /** Reference cut-off shown on full-length GS Paper I results (WI-035). Hidden while gs1Marks is null. */
  cutoffs: z.object({
    gs1Marks: z.number().min(0).max(200).nullable().default(null),
    gs1Label: z.string().trim().min(1).max(120).default("Previous year's General category cut-off"),
  }),
} as const;
export type SettingKey = keyof typeof SETTINGS;
export type SettingValue<K extends SettingKey> = z.infer<(typeof SETTINGS)[K]>;

export async function getSetting<K extends SettingKey>(key: K): Promise<SettingValue<K>> {
  const row = await prisma.systemSetting.findUnique({ where: { key } });
  const parsed = SETTINGS[key].safeParse(row?.value ?? {});
  return (parsed.success ? parsed.data : SETTINGS[key].parse({})) as SettingValue<K>;
}

export async function updateSetting<K extends SettingKey>(actorId: string, key: K, value: unknown) {
  const data = parseOrThrow(SETTINGS[key] as unknown as z.ZodType<SettingValue<K>>, value);
  await prisma.systemSetting.upsert({
    where: { key },
    create: { key, value: data as Prisma.InputJsonValue, updatedById: actorId },
    update: { value: data as Prisma.InputJsonValue, updatedById: actorId },
  });
  await audit({ actorId, action: "settings.update", entityType: "SystemSetting", entityId: key, details: data });
}
