import { PasswordForm } from "@/components/admin/password-form";

export default function AccountPage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-brand-950 sm:text-3xl">Account & password</h1>
      <p className="mb-6 mt-1 text-slate-600">Change the username and password used to sign in to this admin area.</p>
      <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <PasswordForm />
      </div>
    </>
  );
}
