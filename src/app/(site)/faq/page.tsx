import type { Metadata } from "next";
import { getContent } from "@/lib/storage";
import { ButtonLink, PageHero } from "@/components/ui";
import { FaqList } from "@/components/site/faq-list";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about admissions, programs, fees and boarding at Kanyinya TSS.",
};

export default async function FaqPage() {
  const { faqs } = await getContent();
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        text="Answers to the questions parents, students and visitors ask most often."
        crumbs={[{ label: "FAQ" }]}
      />
      <section className="py-24 sm:py-28">
        <div className="container-x max-w-4xl">
          <FaqList faqs={faqs} />
          <div className="mt-12 rounded-2xl bg-brand-50 p-8 text-center">
            <h2 className="text-2xl font-bold text-brand-950">Still have a question?</h2>
            <p className="mt-2 text-slate-600">Our administration office is happy to help.</p>
            <div className="mt-6">
              <ButtonLink href="/contact">Contact us</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
