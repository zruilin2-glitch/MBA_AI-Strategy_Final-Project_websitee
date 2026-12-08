import { parseFamily } from "@/lib/family";
import { memberContext } from "@/lib/member";
import { CREW_LABEL } from "@/lib/products";
import { cleanPicks, MODEL_CHAIN, mockReply, SYSTEM_PROMPT, TOOL, type ChatMsg, type ChatReply } from "@/lib/assistant";

export const maxDuration = 30; // sum of the chain's timeouts is 20s

const MAX_TURNS = 16;

type Part = { text?: string; thought?: boolean; functionCall?: { name: string; args?: { picks?: unknown; message?: string; household?: unknown } } };

async function callGemini(model: string, timeout: number, key: string, messages: ChatMsg[], system: string): Promise<ChatReply> {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    signal: AbortSignal.timeout(timeout),
    headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      // History is sent as plain text only, so no function-call parts (and thought signatures) need replaying.
      contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.text }] })),
      tools: [TOOL],
      // "low" thinking sometimes spent ~575 tokens and hit the 600 cap, leaving an empty reply (MAX_TOKENS). Minimal thinking plus headroom fixes it.
      generationConfig: { maxOutputTokens: 1200, temperature: 0.7, thinkingConfig: { thinkingLevel: "minimal" } },
    }),
  });
  if (!res.ok) throw new Error(`${model} ${res.status}`);
  const data = await res.json();
  const parts: Part[] = data?.candidates?.[0]?.content?.parts ?? [];
  const text = parts.filter((p) => p.text && !p.thought).map((p) => p.text).join("").trim();
  const call = parts.find((p) => p.functionCall?.name === "recommend_products");
  const picks = cleanPicks(call?.functionCall?.args?.picks);
  const reply = text || call?.functionCall?.args?.message?.trim() || "";
  if (!reply && !picks.length) throw new Error(`${model} empty`);
  const household = parseFamily(call?.functionCall?.args?.household);
  return { text: reply || "Here's what I'd grab for your family.", picks, model, household };
}

export async function POST(req: Request) {
  let messages: ChatMsg[] = [];
  let member = false;
  let family: ReturnType<typeof parseFamily> = [];
  try {
    const body = await req.json();
    member = body?.member === true;
    family = parseFamily(body?.family);
    messages = (Array.isArray(body?.messages) ? body.messages : [])
      .filter((m: ChatMsg) => (m?.role === "user" || m?.role === "assistant") && typeof m.text === "string" && m.text.trim())
      .slice(-MAX_TURNS)
      .map((m: ChatMsg) => ({ role: m.role, text: m.text.slice(0, 1000) }));
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  while (messages[0]?.role === "assistant") messages.shift();
  if (!messages.length) return Response.json({ error: "No message" }, { status: 400 });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return Response.json(mockReply(messages, member, family));
  const known = family.length
    ? `\n\nThe customer already told us who's at home (from the HUDDLE Family app or an earlier chat): ${family.map((c) => CREW_LABEL[c]).join(", ")}. Don't ask who's at home again. Ask about ages or sizes only if it changes the pick.`
    : "";
  const system = member ? SYSTEM_PROMPT + memberContext(new Date().toISOString().slice(0, 10)) : SYSTEM_PROMPT + known;

  for (const [model, timeout] of MODEL_CHAIN) {
    try {
      return Response.json(await callGemini(model, timeout, key, messages, system));
    } catch (e) {
      console.warn("[chat] fallback:", (e as Error).message);
    }
  }
  return Response.json(mockReply(messages, member, family));
}
