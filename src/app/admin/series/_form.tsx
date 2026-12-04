import type { TestSeries } from "@/generated/prisma/client";
import { ActionForm, Field, SubmitButton } from "@/components/form";
import type { ActionResult } from "@/lib/action";
import { opts, toIstInput } from "../_lib/util";

type Action = (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;

export function SeriesForm({
  action,
  series,
  pricePaise,
  compareAtPricePaise,
}: {
  action: Action;
  series?: TestSeries | null;
  pricePaise?: number;
  compareAtPricePaise?: number | null;
}) {
  return (
    <ActionForm action={action} className="card space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="title" label="Title" required defaultValue={series?.title} />
        <Field
          name="slug"
          label="URL slug"
          required
          defaultValue={series?.slug}
          hint="Lowercase letters, numbers and dashes, e.g. prelims-2027-full-mocks."
        />
      </div>
      <Field
        name="summary"
        label="Summary"
        required
        defaultValue={series?.summary}
        hint="One or two sentences shown on catalogue cards (10–300 characters)."
      />
      <Field
        name="description"
        label="Description"
        as="textarea"
        rows={6}
        required
        defaultValue={series?.description}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          name="format"
          label="Format"
          as="select"
          defaultValue={series?.format ?? "MIXED"}
          options={opts(["SECTIONAL", "HALF_LENGTH", "FULL_LENGTH", "MIXED"])}
        />
        <Field
          name="paper"
          label="Paper"
          as="select"
          defaultValue={series?.paper ?? "GS1"}
          options={[
            { value: "GS1", label: "GS Paper I" },
            { value: "CSAT", label: "CSAT (Paper II)" },
          ]}
        />
        <Field
          name="difficulty"
          label="Difficulty"
          as="select"
          defaultValue={series?.difficulty ?? "MIXED"}
          options={opts(["EASY", "MEDIUM", "HARD", "MIXED"])}
        />
      </div>
      <Field
        name="features"
        label="Features"
        as="textarea"
        rows={5}
        defaultValue={series?.features.join("\n")}
        hint="One feature per line (up to 12)."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          name="priceRupees"
          label="Price (₹)"
          type="number"
          min={0}
          max={100000}
          step="0.01"
          required
          defaultValue={pricePaise !== undefined ? (pricePaise / 100).toFixed(2) : "0"}
          hint="0 makes the series free to enroll."
        />
        <Field
          name="compareAtRupees"
          label="Original price (₹, optional)"
          type="number"
          min={0}
          max={100000}
          step="0.01"
          defaultValue={compareAtPricePaise ? (compareAtPricePaise / 100).toFixed(2) : ""}
          hint="Shown struck through beside the price. Use only a real earlier or list price; leave empty for none."
        />
        <Field name="sortOrder" label="Sort order" type="number" min={0} defaultValue={series?.sortOrder ?? 0} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          name="availableFrom"
          label="Available from (IST)"
          type="datetime-local"
          defaultValue={toIstInput(series?.availableFrom)}
          hint="Optional. Leave empty to make it available immediately."
        />
        <Field
          name="availableUntil"
          label="Available until (IST)"
          type="datetime-local"
          defaultValue={toIstInput(series?.availableUntil)}
          hint="Optional. Leave empty for no end date."
        />
      </div>
      <SubmitButton>{series ? "Save series" : "Create series"}</SubmitButton>
    </ActionForm>
  );
}
