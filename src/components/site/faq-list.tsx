import { ChevronDown } from "lucide-react";

export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => (
        <details
          key={i}
          className="group rounded-2xl border border-slate-200 bg-white open:border-brand-300 open:shadow-sm"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-lg font-semibold text-brand-950 [&::-webkit-details-marker]:hidden">
            {f.question}
            <ChevronDown className="h-5 w-5 shrink-0 text-brand-600 transition group-open:rotate-180" aria-hidden />
          </summary>
          <p className="whitespace-pre-line px-6 pb-6 leading-relaxed text-slate-600">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
