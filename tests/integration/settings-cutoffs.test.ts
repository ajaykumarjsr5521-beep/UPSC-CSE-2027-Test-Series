import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/server/db";
import { getSetting, updateSetting } from "@/server/services/settings";
import { createUser, resetDb } from "../helpers";

describe("cut-off setting (WI-035)", () => {
  beforeEach(resetDb);

  it("defaults to hidden, saves a value with an audit entry, and rejects out-of-range marks", async () => {
    const admin = await createUser({ role: "ADMIN" });
    expect((await getSetting("cutoffs")).gs1Marks).toBeNull();

    await updateSetting(admin.id, "cutoffs", { gs1Marks: 87.98, gs1Label: "CSE Prelims 2025 General" });
    expect(await getSetting("cutoffs")).toEqual({ gs1Marks: 87.98, gs1Label: "CSE Prelims 2025 General" });
    expect(await prisma.auditLog.count({ where: { action: "settings.update", entityId: "cutoffs" } })).toBe(1);

    await expect(updateSetting(admin.id, "cutoffs", { gs1Marks: 250, gs1Label: "x" })).rejects.toMatchObject({
      code: "VALIDATION",
    });
    await updateSetting(admin.id, "cutoffs", { gs1Marks: null, gs1Label: "x" });
    expect((await getSetting("cutoffs")).gs1Marks).toBeNull();
  });
});
