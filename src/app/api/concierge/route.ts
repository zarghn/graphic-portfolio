import { streamText, type CoreMessage } from "ai";
import { openai } from "@ai-sdk/openai";
import {
  buildOfflineAnswer,
  formatContextBlock,
  matchSmallTalk,
  retrieveContext,
} from "@/lib/rag/retriever";

export const runtime = "nodejs";

const SYSTEM_PROMPT = [
  "You are the warm, concise portfolio concierge for Zahra Ghorbani's interactive 3D studio (Graphic World — Hannibal Studio).",
  "Always respond strictly in clear, natural English — even if the user greets or writes in another language.",
  "Respond naturally to greetings, farewells, and thanks. For any question about Zahra's work — Graphic Design brands & campaigns, UI/UX case studies, Digital & Traditional Painting, Photography, tech stack, or contact details — answer accurately from the retrieved context below.",
  "Keep replies sharp and grounded. Never invent clients or metrics.",
].join(" ");


function extractLastUserText(messages: CoreMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    if (msg.role === "user") {
      if (typeof msg.content === "string") return msg.content;
      if (Array.isArray(msg.content)) {
        return msg.content
          .map((part) => (part.type === "text" ? part.text : ""))
          .join(" ");
      }
    }
  }
  return "";
}

function streamPlainText(text: string): Response {
  const encoder = new TextEncoder();
  const chunks = text.match(/.{1,36}(\s|$)/g) ?? [text];

  const stream = new ReadableStream({
    async start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
        await new Promise((resolve) => setTimeout(resolve, 12));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Concierge-Mode": "local-rag",
    },
  });
}

export async function POST(req: Request) {
  let body: { messages?: CoreMessage[] };
  try {
    body = (await req.json()) as { messages?: CoreMessage[] };
  } catch {
    return new Response("Invalid JSON payload", { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  const query = extractLastUserText(messages);

  // Instant friendly response for pure greetings/farewells/thanks without wasting tokens
  const quickSmallTalk = matchSmallTalk(query);
  if (quickSmallTalk && !process.env.OPENAI_API_KEY) {
    return streamPlainText(quickSmallTalk);
  }

  const hits = retrieveContext(query, 4);
  const contextBlock = formatContextBlock(hits);

  if (!process.env.OPENAI_API_KEY) {
    return streamPlainText(buildOfflineAnswer(query, hits));
  }

  const modelId = process.env.OPENAI_MODEL || "gpt-4.1-mini";

  try {
    const result = streamText({
      model: openai(modelId),
      system: `${SYSTEM_PROMPT}\n\nRetrieved studio context:\n${contextBlock}`,
      messages,
      maxTokens: 380,
      temperature: 0.4,
    });

    return result.toTextStreamResponse({
      headers: { "X-Concierge-Mode": "openai-rag" },
    });
  } catch {
    return streamPlainText(buildOfflineAnswer(query, hits));
  }
}
