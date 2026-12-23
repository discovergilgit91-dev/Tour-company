import "server-only";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

/** One stored chat line, as kept in chat_conversations.messages (jsonb array). */
export type StoredChatMessage = {
  role: "user" | "assistant";
  content: string;
  at: string;
  /** True when the visitor was shown the canned fallback because n8n failed. */
  fallback?: boolean;
};

/**
 * Appends one exchange (the visitor's message and the reply they were shown)
 * to the conversation for this session id, creating the row on first use.
 * Runs through the append_chat_messages() SQL function so concurrent turns
 * can't overwrite each other. Never throws, and never logs message text.
 */
export async function saveChatTurn(sessionId: string, userText: string, replyText: string, fallback: boolean) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return; // Not configured yet: the chat itself keeps working.

  const now = new Date().toISOString();
  const turn: StoredChatMessage[] = [
    { role: "user", content: userText, at: now },
    { role: "assistant", content: replyText, at: now, ...(fallback ? { fallback: true } : {}) },
  ];

  try {
    const { error } = await supabase.rpc("append_chat_messages", { p_session_id: sessionId, p_messages: turn });
    if (error) {
      console.error(`[chatStore] save failed: ${error.code ?? ""} ${error.message} (${new Date().toISOString()})`);
    }
  } catch {
    console.error(`[chatStore] save failed to reach Supabase (${new Date().toISOString()})`);
  }
}
