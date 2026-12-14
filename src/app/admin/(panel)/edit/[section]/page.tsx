import { notFound } from "next/navigation";
import { SECTIONS, isSectionKey } from "@/lib/admin-sections";
import { getContent } from "@/lib/storage";
import { defaultContent } from "@/content/defaults";
import { ContentEditor } from "@/components/admin/content-editor";
import type { Json } from "@/components/admin/fields";

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ section: s.key }));
}

export default async function EditSectionPage({ params }: PageProps<"/admin/edit/[section]">) {
  const { section } = await params;
  if (!isSectionKey(section)) notFound();
  const info = SECTIONS.find((s) => s.key === section)!;
  const content = await getContent();

  return (
    <ContentEditor
      key={section}
      section={section}
      label={info.label}
      description={info.description}
      page={info.page}
      initial={content[section] as unknown as Json}
      defaults={defaultContent[section] as unknown as Json}
    />
  );
}
