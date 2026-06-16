export default function BoardroomPage() {
  return (
    <div>
      <h1 className="text-5xl font-bold mb-6">
        AI Boardroom
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="rounded-3xl border border-zinc-800 p-6">
          Research Scientist
        </div>

        <div className="rounded-3xl border border-zinc-800 p-6">
          Founder
        </div>

        <div className="rounded-3xl border border-zinc-800 p-6">
          Investor
        </div>

        <div className="rounded-3xl border border-zinc-800 p-6">
          Future Self
        </div>

      </div>
    </div>
  );
}