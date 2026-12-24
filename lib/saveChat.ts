import "server-only";
import { createServiceClient } from "./supabase/service";

export type ChatLogMessage = { role: "user" | "bot"; text: string; at: string };

/**
 * Adds messages to a conversation in chat_conversations, creating the row on
 * the first message. The database function appends in one step, so two quick
 * messages can't overwrite each other. Never throws: a failed save must not
 * affect the visitor's chat. Message text is never logged.
 */
export async function saveChatMessages(sessionId: string, messages: ChatLogMessage[]): Promise<void> {
  try {
    const { error } = await createServiceClient().rpc("append_chat_messages", {
      p_session_id: sessionId,
      p_messages: messages,
    });
    if (error) console.error(`[saveChat] could not save a conversation: ${error.message}`);
  } catch (error) {
    console.error(`[saveChat] could not save a conversation: ${error instanceof Error ? error.message : "unknown error"}`);
  }
}
