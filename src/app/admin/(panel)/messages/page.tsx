import { Suspense } from "react";
import { readMessages } from "@/lib/storage";
import { getSession } from "@/lib/auth";
import { MessageList } from "@/components/admin/message-list";

async function Inbox() {
  if (!(await getSession())) return null;
  const messages = await readMessages();
  return <MessageList messages={messages} />;
}

export default function MessagesPage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-brand-950 sm:text-3xl">Messages</h1>
      <p className="mb-6 mt-1 text-slate-600">Messages sent through the Contact page of the website.</p>
      <Suspense fallback={<p className="text-slate-500">Loading messages…</p>}>
        <Inbox />
      </Suspense>
    </>
  );
}
