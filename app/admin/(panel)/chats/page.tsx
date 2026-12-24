import Link from "next/link";
import Pagination from "@/components/admin/Pagination";
import { CARD_CLASS } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateTime } from "@/lib/admin/format";
import { listConversations, parsePage } from "@/lib/admin/records";

export default async function ChatsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  await requireAdmin();
  const page = parsePage((await searchParams).page);
  const { rows, total } = await listConversations(page);

  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="font-serif text-3xl text-forest">Chats</h1>
        <p className="text-sm text-muted">{total.toLocaleString("en")} in total</p>
      </div>

      {rows.length > 0 ? (
        <ul className={`${CARD_CLASS} mt-5 divide-y divide-forest/8 overflow-hidden`}>
          {rows.map((chat) => (
            <li key={chat.id}>
              <Link
                href={`/admin/chats/${chat.id}`}
                className="block px-4 py-3.5 transition-colors hover:bg-gold/[0.07] sm:px-5"
              >
                <p className="line-clamp-2 text-sm font-semibold text-forest [overflow-wrap:anywhere]">
                  {chat.messages.find((message) => message.role === "user")?.text ?? "Empty conversation"}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {chat.messages.length} messages · last one {formatDateTime(chat.updated_at)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`${CARD_CLASS} mt-5 p-6 text-sm text-muted`}>
          {page > 1 ? "There are no conversations on this page." : "No conversations yet."}
        </p>
      )}

      <Pagination basePath="/admin/chats" page={page} total={total} />
    </>
  );
}
