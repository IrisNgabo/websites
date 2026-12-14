import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { TriangleAlert } from "lucide-react";
import { AdminSidebar } from "@/components/admin/sidebar";
import { usingDefaultPassword } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

async function DefaultPasswordWarning() {
  if (!(await usingDefaultPassword())) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-amber-200 bg-amber-50 px-6 py-3 text-sm text-amber-900">
      <TriangleAlert className="h-4 w-4" aria-hidden />
      You are still using the default admin password.
      <Link href="/admin/account" className="font-semibold underline underline-offset-2">
        Change it now
      </Link>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <Suspense>
          <DefaultPasswordWarning />
        </Suspense>
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">{children}</div>
      </div>
    </div>
  );
}
