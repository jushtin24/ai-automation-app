export async function POST(req: Request) {
  const body = await req.json();
  const targetUrl =
    process.env.N8N_WEBHOOK_URL ||
    "http://localhost:5678/webhook-test/ai-response";

  try {
    const upstream = await fetch(targetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const text = await upstream.text();

    return new Response(text, {
      status: upstream.status,
      headers: { "Content-Type": "text/plain" },
    });
  } catch (error) {
    console.error("AI response proxy error:", error);
    return new Response("Error connecting to AI service", { status: 502 });
  }
}
