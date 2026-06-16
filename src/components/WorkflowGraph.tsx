"use client";

type Props = {
  logs: string[];
};

export default function WorkflowGraph({ logs }: Props) {
  const plannerDone = logs.some((l) =>
    l.includes("Mission broken")
  );

  const researchDone = logs.some((l) =>
    l.includes("Research completed")
  );

  const analystDone = logs.some((l) =>
    l.includes("evaluating")
  );

  const reportDone = logs.some((l) =>
    l.includes("Mission completed")
  );

  const getColor = (active: boolean) =>
    active
      ? "border-green-500 bg-green-500/20 text-green-400"
      : "border-zinc-700 bg-zinc-900 text-zinc-400";

  return (
    <div className="flex flex-col items-center gap-4 py-8">

      <div className={`px-6 py-3 rounded-xl border ${getColor(plannerDone)}`}>
        🧠 Planner
      </div>

      <div className="h-8 w-px bg-zinc-700" />

      <div className={`px-6 py-3 rounded-xl border ${getColor(researchDone)}`}>
        🔍 Research
      </div>

      <div className="h-8 w-px bg-zinc-700" />

      <div className={`px-6 py-3 rounded-xl border ${getColor(analystDone)}`}>
        📊 Analyst
      </div>

      <div className="h-8 w-px bg-zinc-700" />

      <div className={`px-6 py-3 rounded-xl border ${getColor(reportDone)}`}>
        📝 Reporter
      </div>

    </div>
  );
}