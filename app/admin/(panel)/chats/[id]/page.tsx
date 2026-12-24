import Link from "next/link";
import { notFound } from "next/navigation";
import NotesForm from "@/components/admin/NotesForm";
import { CARD_CLASS } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateTime } from "@/lib/admin/format";
import { getConversation } from "@/lib/admin/records";

export default async function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const chat = await getConversation((await params).id);
  if (!chat) notFound();

  return (
    <>
      <Link href="/admin/chats" className="inline-flex min-h-11 items-center text-sm font-semibold text-green">
        ← All chats
      </Link>
      <h1 className="mt-1 font-serif text-3xl text-forest">Conversation</h1>
      <p className="mt-1 text-sm text-muted">Started {formatDateTime(chat.created_at)}</p>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_22rem]">
        <ol className={`${CARD_CLASS} space-y-4 p-4 sm:p-6`}>
          {chat.messages.map((message, index) => {
            const visitor = message.role === "user";
            return (
              <li key={index} className={`flex flex-col ${visitor ? "items-end" : "items-start"}`}>
                <p
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed [overflow-wrap:anywhere] ${
                    visitor ? "rounded-br-sm bg-green text-white" : "rounded-bl-sm bg-cream text-forest"
                  }`}
                >
                  {message.text}
                </p>
                <p className="mt-1 px-1 text-xs text-muted">
                  {visitor ? "Visitor" : "Assistant"} · {formatDateTime(message.at)}
                </p>
              </li>
            );
          })}
        </ol>

        <section className={`${CARD_CLASS} p-5 sm:p-6`}>
          <h2 className="font-serif text-xl text-forest">Follow-up</h2>
          <NotesForm table="chat_conversations" id={chat.id} notes={chat.notes} />
        </section>
      </div>
    </>
  );
}
