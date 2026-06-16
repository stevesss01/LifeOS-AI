"use client";

import { useState } from "react";

type AgentCardProps = {
  emoji: string;
  title: string;
  data: any;
};

function AgentCard({
  emoji,
  title,
  data,
}: AgentCardProps) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
      <h2 className="text-2xl font-bold mb-4">
        {emoji} {title}
      </h2>

      <div className="space-y-4">
        <div>
          <div className="text-sm text-zinc-500">
            Position
          </div>

          <div>
            {data?.position || "Waiting..."}
          </div>
        </div>

        <div>
          <div className="text-sm text-zinc-500">
            Reasoning
          </div>

          <div>
            {data?.reasoning || "Waiting..."}
          </div>
        </div>

        <div>
          <div className="text-sm text-zinc-500">
            Risks
          </div>

          <div>
            {data?.risks || "Waiting..."}
          </div>
        </div>

        <div className="text-green-400">
          Vote: {data?.vote || "-"}
        </div>
      </div>
    </div>
  );
}

export default function BoardroomPage() {
  const [question, setQuestion] = useState("");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const runBoardroom = async () => {
    if (!question.trim()) return;

    setRunning(true);
    setResult(null);

    try {
      const response = await fetch("/api/boardroom", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResult(data.result);
      }
    } catch (error) {
      console.error(error);
    }

    setRunning(false);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          AI Boardroom
        </h1>

        <p className="text-zinc-400 mb-8">
          Five expert agents debate your decision.
        </p>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8">

          <textarea
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
            placeholder="Should I focus on AI Research or AI Startups?"
            className="w-full h-40 rounded-2xl bg-zinc-900 border border-zinc-700 p-4"
          />

          <button
            onClick={runBoardroom}
            disabled={running}
            className="mt-6 px-8 py-3 rounded-xl bg-white text-black font-semibold disabled:opacity-50"
          >
            {running
              ? "Boardroom Thinking..."
              : "Convene Boardroom"}
          </button>

        </div>

        {running && (
          <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <div>🧪 Research Scientist analyzing...</div>
            <div>🚀 Founder evaluating...</div>
            <div>💰 Investor assessing...</div>
            <div>🎓 Professor reviewing...</div>
            <div>🔮 Future Self simulating...</div>
          </div>
        )}

        {result && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-10">

              <AgentCard
                emoji="🧪"
                title="Research Scientist"
                data={result.scientist}
              />

              <AgentCard
                emoji="🚀"
                title="Founder"
                data={result.founder}
              />

              <AgentCard
                emoji="💰"
                title="Investor"
                data={result.investor}
              />

              <AgentCard
                emoji="🎓"
                title="Professor"
                data={result.professor}
              />

              <AgentCard
                emoji="🔮"
                title="Future Self"
                data={result.futureSelf}
              />

            </div>

            <div className="mt-10 rounded-3xl border border-green-500 bg-green-500/10 p-8">

              <h2 className="text-3xl font-bold text-green-400 mb-4">
                Chairman Decision
              </h2>

              <div className="text-xl font-semibold">
                {result.chairman?.decision}
              </div>

              <div className="mt-3">
                Confidence:
                {" "}
                {result.chairman?.confidence}%
              </div>

              <p className="mt-4 text-zinc-300">
                {result.chairman?.summary}
              </p>

            </div>
          </>
        )}
      </div>
    </main>
  );
}