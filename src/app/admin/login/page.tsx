import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-brand-950 px-4 py-12">
      <div className="relative w-full max-w-md">
        <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="p-8 sm:p-10">
            <Logo name="Kanyinya TSS" />
            <h1 className="mt-8 text-2xl font-bold text-brand-950">Website admin</h1>
            <p className="mt-1 text-sm text-slate-600">Sign in to update the content of the school website.</p>
            <Suspense>
              <LoginForm />
            </Suspense>
          </div>
        </div>
        <Link href="/" className="mt-6 inline-flex items-center gap-2 text-sm text-brand-200 hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to the website
        </Link>
      </div>
    </main>
  );
}
