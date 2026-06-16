export default function FuturePage() {
  return (
    <div>
      <h1 className="text-5xl font-bold mb-6">
        Future Simulator
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="rounded-3xl border border-zinc-800 p-6">
          <h2 className="text-xl font-bold">
            Research Path
          </h2>

          <div className="mt-4">
            Success Score: 89%
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-800 p-6">
          <h2 className="text-xl font-bold">
            Startup Path
          </h2>

          <div className="mt-4">
            Success Score: 73%
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-800 p-6">
          <h2 className="text-xl font-bold">
            Corporate Path
          </h2>

          <div className="mt-4">
            Success Score: 81%
          </div>
        </div>

      </div>
    </div>
  );
}