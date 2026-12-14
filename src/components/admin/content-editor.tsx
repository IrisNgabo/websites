"use client";

import { useEffect, useState, useTransition } from "react";
import { CheckCircle2, ExternalLink, Loader2, RotateCcw, Save, TriangleAlert } from "lucide-react";
import { resetSectionAction, saveSectionAction } from "@/lib/admin-actions";
import { Field, type Json } from "./fields";

export function ContentEditor({
  section,
  label,
  description,
  page,
  initial,
  defaults,
}: {
  section: string;
  label: string;
  description: string;
  page: string;
  initial: Json;
  defaults: Json;
}) {
  const [value, setValue] = useState<Json>(initial);
  const [savedJson, setSavedJson] = useState(() => JSON.stringify(initial));
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const dirty = JSON.stringify(value) !== savedJson;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const save = () =>
    startTransition(async () => {
      try {
        const res = await saveSectionAction(section, value);
        if (!res.ok) {
          setStatus({ ok: false, msg: res.error });
          return;
        }
        setValue(res.value as Json);
        setSavedJson(JSON.stringify(res.value));
        setStatus({ ok: true, msg: "Saved — the website is updated." });
      } catch {
        setStatus({
          ok: false,
          msg: "Could not save. Your session may have expired — please sign in again.",
        });
      }
    });

  const reset = () => {
    if (!confirm(`Restore “${label}” to the original content? Your changes in this section will be lost.`)) return;
    startTransition(async () => {
      const res = await resetSectionAction(section);
      if (res.ok) {
        setValue(defaults);
        setSavedJson(JSON.stringify(defaults));
        setStatus({ ok: true, msg: "Restored to the original content." });
      }
    });
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-brand-950 sm:text-3xl">{label}</h1>
        <p className="text-slate-600">{description}</p>
      </div>

      <div className="sticky top-[64px] z-20 -mx-4 mb-6 flex flex-wrap items-center gap-3 border-y border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border lg:top-3">
        <button
          type="button"
          onClick={save}
          disabled={pending || !dirty}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <Save className="h-4 w-4" aria-hidden />
          )}
          Save changes
        </button>
        {dirty ? (
          <span className="text-sm font-medium text-amber-700">You have unsaved changes</span>
        ) : (
          status && (
            <span
              className={`flex items-center gap-1.5 text-sm ${status.ok ? "text-brand-700" : "text-red-600"}`}
              role="status"
            >
              {status.ok ? (
                <CheckCircle2 className="h-4 w-4" aria-hidden />
              ) : (
                <TriangleAlert className="h-4 w-4" aria-hidden />
              )}
              {status.msg}
            </span>
          )
        )}
        {dirty && status && !status.ok && <span className="text-sm text-red-600">{status.msg}</span>}
        <div className="ml-auto flex items-center gap-2">
          <a
            href={page}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            <ExternalLink className="h-4 w-4" aria-hidden /> View page
          </a>
          <button
            type="button"
            onClick={reset}
            disabled={pending}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Restore original
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <Field name={section} value={value} template={defaults} onChange={setValue} />
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={save}
          disabled={pending || !dirty}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save className="h-4 w-4" aria-hidden /> Save changes
        </button>
      </div>
    </div>
  );
}
