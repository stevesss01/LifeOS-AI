export default function AutomationsPage() {
  return (
    <div>
      <h1 className="text-5xl font-bold mb-8">
        Automation Center
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="rounded-3xl border border-zinc-800 p-6">
          <h2 className="text-xl font-bold">
            Daily Internship Scanner
          </h2>

          <p className="text-zinc-400 mt-3">
            Runs every morning and finds new AI opportunities.
          </p>
        </div>

        <div className="rounded-3xl border border-zinc-800 p-6">
          <h2 className="text-xl font-bold">
            AI Trend Radar
          </h2>

          <p className="text-zinc-400 mt-3">
            Tracks latest trends in AI.
          </p>
        </div>

      </div>
    </div>
  );
}