"use client";

export default function AutomationsPage() {
  return (
    <main className="text-white">
      <h1 className="text-4xl md:text-6xl font-bold mb-8">
        Automation Center
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <h2 className="text-xl font-bold">
            Daily Internship Scanner
          </h2>

          <p className="text-zinc-400 mt-3">
            Scans for new AI, ML and software
            engineering opportunities.
          </p>

          <div className="mt-4 text-green-400">
            Active
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <h2 className="text-xl font-bold">
            AI Trend Radar
          </h2>

          <p className="text-zinc-400 mt-3">
            Tracks important AI developments and
            emerging technologies.
          </p>

          <div className="mt-4 text-green-400">
            Active
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <h2 className="text-xl font-bold">
            Project Progress Monitor
          </h2>

          <p className="text-zinc-400 mt-3">
            Keeps track of project execution and
            consistency.
          </p>

          <div className="mt-4 text-yellow-400">
            Coming Soon
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <h2 className="text-xl font-bold">
            Goal Achievement Tracker
          </h2>

          <p className="text-zinc-400 mt-3">
            Measures progress toward long-term
            career objectives.
          </p>

          <div className="mt-4 text-yellow-400">
            Coming Soon
          </div>
        </div>

      </div>
    </main>
  );
}