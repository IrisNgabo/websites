import { getContent } from "@/lib/storage";
import { SiteFooter, SiteHeader } from "@/components/site/chrome";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader content={content} />
      <main id="main">{children}</main>
      <SiteFooter content={content} />
    </>
  );
}
