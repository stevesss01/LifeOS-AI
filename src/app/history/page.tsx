"use client";

import { useEffect, useState } from "react";
import {
  getMissionHistory,
  clearMissionHistory,
} from "@/lib/storage";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    setHistory(getMissionHistory());
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-10">

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl md:text-6xl font-bold">
            Mission History
          </h1>

          <button
            onClick={() => {
              clearMissionHistory();
              setHistory([]);
            }}
            className="px-4 py-2 rounded-xl bg-red-500 text-white"
          >
            Clear History
          </button>
        </div>

        {history.length === 0 ? (
          <div className="text-zinc-400">
            No missions found.
          </div>
        ) : (
          <div className="space-y-6">

            {history.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6"
              >
                <h2 className="text-2xl font-bold mb-2">
                  {item.result?.title ||
                    item.mission}
                </h2>

                <div className="text-zinc-500 mb-4">
                  {item.createdAt}
                </div>

                <p className="text-zinc-300">
                  {item.result?.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-3">

                  <div className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400">
                    Confidence:{" "}
                    {item.result?.confidence}
                  </div>

                  <div className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400">
                    {item.result?.difficulty}
                  </div>

                  <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400">
                    {item.result?.timeline}
                  </div>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </main>
  );
}