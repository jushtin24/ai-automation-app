"use client";

import { useState } from "react";
import { supabase } from "@/src/lib/supabase";
import { PromptCard } from "@/components/ai/PromptCard";
import { ResponseCard } from "@/components/ai/ResponseCard";

export default function Home() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);


  const handleSubmit = async () => {
    setLoading(true);

    try {
      const res = await fetch("/api/ai-response", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      if (!res.ok) {
        throw new Error(`AI response failed (${res.status})`);
      }

      const text = await res.text();

      console.log("RAW RESPONSE:", text);

      setResponse(text);
      await supabase.from("ai_logs").insert([
        {
          prompt: message,
          response: text,
        },
      ]);
    } catch (err) {
      console.error(err);
      setResponse("Error connecting to n8n");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="text-3xl font-semibold text-slate-900 font-[system-ui,-apple-system,BlinkMacSystemFont,'SF Pro Text','SF Pro Display','Helvetica Neue',Arial,sans-serif]">
          AI Automation
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <PromptCard
            message={message}
            loading={loading}
            onMessageChange={setMessage}
            onSubmit={handleSubmit}
          />
          <ResponseCard response={response} />
        </div>
      </div>
    </main>
  );
}