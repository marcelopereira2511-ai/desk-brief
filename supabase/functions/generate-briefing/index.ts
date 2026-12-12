import OpenAI from "npm:openai";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { product, region, clientName } = await req.json();

    const client = new OpenAI({
      apiKey: Deno.env.get("OPENAI_API_KEY"),
    });

    const systemPrompt = `You are a senior market analyst at AFS Energy, a leading European environmental commodities broker based in Amsterdam.

You write concise, professional daily market briefings for energy brokers. Your briefings are:
- Data-driven and specific — include actual price movements, percentages, or trends when available
- Structured clearly with 3 sections: Market Overview, Key Developments, Broker Talking Points
- Written in a confident, professional tone suitable for client conversations
- Focused only on the requested product and region
- Maximum 300 words total

Always end with 2-3 specific talking points a broker can use directly in a client call today.`;

    const response = await client.responses.create({
      model: "gpt-4o",
      tools: [{ type: "web_search_preview" }],
      instructions: systemPrompt,
      input: `Generate a morning market briefing for:
- Product: ${product}
- Region: ${region}
${clientName ? `- For client context: ${clientName}` : ""}

Search for the latest news and market data for this product and region from the past 24-48 hours. Then write the briefing.`,
    });

    const textContent = response.output
      .filter((block) => block.type === "message")
      .flatMap((block) => block.content)
      .filter((c) => c.type === "output_text")
      .map((c) => c.text)
      .join("\n");

    return new Response(JSON.stringify({ briefing: textContent }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
