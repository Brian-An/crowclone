import { Router } from "express";
import type { Request, Response } from "express";

const router = Router();

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

router.post("/chat/stream", async (req: Request, res: Response) => {
  const { messages } = req.body;

  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no",
  });

  let aborted = false;
  res.on("close", () => {
    aborted = true;
  });

  const lastUserMessage =
    messages?.findLast?.((m: { role: string }) => m.role === "user")?.content ||
    "";

  const mockResponse = `You said: "${lastUserMessage}". This is a mock response from the CrowClone backend. In production, this would be powered by an LLM with RAG context from your knowledge base.`;
  const words = mockResponse.split(" ");

  for (const word of words) {
    if (aborted) return;
    res.write(`data: ${JSON.stringify({ token: word + " " })}\n\n`);
    await sleep(50);
  }

  res.write("data: [DONE]\n\n");
  res.end();
});

export default router;
