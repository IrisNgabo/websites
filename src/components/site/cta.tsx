import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui";

/** Closing call-to-action: a rounded navy card that sits on white, so it never merges into the footer. */
export function CallToAction({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
          {/* soft light, top right */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-brand-100/85">{text}</p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href="/admissions" variant="light">
                How to apply <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost-light">
                <Phone className="h-4 w-4" aria-hidden /> Contact us
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
