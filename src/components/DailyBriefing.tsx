export default function DailyBriefing() {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 mb-8">

      <h2 className="text-2xl font-bold">
        {greeting}, Shyam
      </h2>

      <div className="mt-4 space-y-2">

        <div>
          🎯 Focus: LifeOS AI
        </div>

        <div>
          📚 Continue Agentic AI
        </div>

        <div>
          🚀 Goal: Research Internship
        </div>

      </div>
    </div>
  );
}