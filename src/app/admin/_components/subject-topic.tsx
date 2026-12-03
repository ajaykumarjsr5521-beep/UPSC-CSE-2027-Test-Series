"use client";

import { useId, useState } from "react";

export type SubjectOption = { id: string; name: string; topics: { id: string; name: string }[] };

/** Linked subject → topic selects; the topic list is filtered by the chosen subject. */
export function SubjectTopicFields({
  subjects,
  subjectId,
  topicId,
  errors,
  required = true,
}: {
  subjects: SubjectOption[];
  subjectId?: string;
  topicId?: string;
  errors?: { subjectId?: string; topicId?: string };
  required?: boolean;
}) {
  const [subject, setSubject] = useState(subjectId ?? "");
  const [topic, setTopic] = useState(topicId ?? "");
  const id = useId();
  const topics = subjects.find((s) => s.id === subject)?.topics ?? [];
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor={`${id}-s`} className="label">
          Subject{required && <span className="text-red-600"> *</span>}
        </label>
        <select
          id={`${id}-s`}
          name="subjectId"
          className="input"
          value={subject}
          aria-invalid={errors?.subjectId ? true : undefined}
          onChange={(e) => {
            setSubject(e.target.value);
            setTopic("");
          }}
        >
          <option value="">Choose a subject…</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        {errors?.subjectId && <p className="mt-1 text-xs text-red-700">{errors.subjectId}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-t`} className="label">
          Topic{required && <span className="text-red-600"> *</span>}
        </label>
        <select
          id={`${id}-t`}
          name="topicId"
          className="input"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={!subject}
          aria-invalid={errors?.topicId ? true : undefined}
        >
          <option value="">{subject ? "Choose a topic…" : "Choose a subject first"}</option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        {errors?.topicId && <p className="mt-1 text-xs text-red-700">{errors.topicId}</p>}
      </div>
    </div>
  );
}
