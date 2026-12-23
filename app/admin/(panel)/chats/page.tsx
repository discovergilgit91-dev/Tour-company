import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, Notice, PageTitle, Pagination, pageFrom } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { listChats } from "@/lib/admin/data";
import { formatDateTime } from "@/lib/admin/format";

export const metadata: Metadata = { title: "Chats" };

export default async function AdminChatsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  await requireAdmin();
  const { page } = await searchParams;
  const result = await listChats(pageFrom(page));

  return (
    <>
      <PageTitle title="Chats" subtitle="Chat widget conversations, most recently active first." />

      {!result.ok ? (
        <Notice message={result.message} />
      ) : result.data.rows.length === 0 ? (
        <EmptyState text="No conversations saved yet. They appear here once visitors use the chat widget." />
      ) : (
        <>
          <ul className="divide-y divide-forest/[0.07] overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-[0_0.125rem_1rem_rgba(18,36,28,0.05)]">
            {result.data.rows.map((chat) => (
              <li key={chat.session_id}>
                <Link
                  href={`/admin/chats/${chat.session_id}`}
                  className="block px-4 py-3.5 transition-colors hover:bg-cream/70 focus-visible:bg-cream/70 focus-visible:outline-none sm:px-5"
                >
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="text-xs text-muted">Last message {formatDateTime(chat.updated_at)}</span>
                    <span className="text-xs font-medium text-forest/70">
                      {chat.message_count} {chat.message_count === 1 ? "message" : "messages"}
                    </span>
                  </span>
                  <span className="mt-1 block truncate text-sm text-forest">
                    {chat.first?.content ?? <span className="text-muted">(empty)</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Pagination
            basePath="/admin/chats"
            params={{}}
            page={result.data.page}
            pageCount={result.data.pageCount}
            total={result.data.total}
          />
        </>
      )}
    </>
  );
}
