// Tiny event bus so any button can open the AI chat with an optional starter message.
export const CHAT_EVENT = "huddle:open-chat";

export function openChat(prompt?: string) {
  window.dispatchEvent(new CustomEvent(CHAT_EVENT, { detail: prompt }));
}
