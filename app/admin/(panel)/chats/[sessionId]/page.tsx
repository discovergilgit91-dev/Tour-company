import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { getChat } from "@/lib/admin/data";
import { formatDateTime } from "@/lib/admin/format";

export const metadata: Metadata = { title: "Chat" };

export default async function AdminChatPage({ params }: { params: Promise<{ sessionId: string }> }) {
  await requireAdmin();
  const { sessionId } = await params;
  const result = await getChat(sessionId);
  const back = { href: "/admin/chats", label: "All chats" };

  if (!result.ok) {
    return (
      <>
        <PageTitle title="Chat" back={back} />
        <Notice message={result.message} />
      </>
    );
  }
  const chat = result.data;
  if (!chat) notFound();
  const messages = Array.isArray(chat.messages) ? chat.messages : [];

  return (
    <>
      <PageTitle
        title="Conversation"
        subtitle={`Started ${formatDateTime(chat.created_at)} · ${messages.length} messages`}
        back={back}
      />

      <div className="mx-auto max-w-3xl rounded-2xl border border-forest/10 bg-white p-3 shadow-[0_0.125rem_1rem_rgba(18,36,28,0.05)] sm:p-6">
        <ol className="space-y-4">
          {messages.map((message, index) => {
            const fromVisitor = message.role === "user";
            return (
              <li key={index} className={`flex flex-col ${fromVisitor ? "items-end" : "items-start"}`}>
                <span className="mb-1 px-1 text-[0.6875rem] text-muted">
                  {fromVisitor ? "Visitor" : "Concierge"} · {formatDateTime(message.at)}
                  {message.fallback && " · fallback reply (the bot was unavailable)"}
                </span>
                <p
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    fromVisitor ? "rounded-br-sm bg-green text-white" : "rounded-bl-sm bg-cream text-forest"
                  }`}
                >
                  {message.content}
                </p>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 border-t border-forest/[0.07] pt-3 text-[0.6875rem] text-muted">Session id: {chat.session_id}</p>
      </div>
    </>
  );
}
