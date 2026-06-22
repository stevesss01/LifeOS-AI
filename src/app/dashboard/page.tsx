"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import WorkflowGraph from "@/components/WorkflowGraph";
import { saveMission } from "@/lib/storage";
import DailyBriefing from "@/components/DailyBriefing";
import { exportPDF } from "@/lib/pdf";

export default function Home() {
  const [mission, setMission] = useState("");
  const [running, setRunning] = useState(false);
 const [output, setOutput] = useState<any>(null);
const reportRef = useRef<HTMLDivElement>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const launchMission = async () => {
    if (!mission.trim()) return;

    setRunning(true);
    setOutput(null);
    setLogs([]);

    const addLog = (msg: string) => {
      setLogs((prev) => [...prev, msg]);
    };

    try {
      addLog("🧠 Planner Agent analyzing mission...");
      await new Promise((r) => setTimeout(r, 1000));

      addLog("✅ Mission broken into executable tasks");
      await new Promise((r) => setTimeout(r, 1000));

      addLog("🔍 Research Agent gathering information...");

      

      const response = await fetch("/api/mission", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    mission,
  }),
});

if (!response.ok) {
  const errorText = await response.text();

  console.error("API ERROR:");
  console.error(errorText);

  throw new Error(
    `Mission API failed (${response.status})`
  );
}

const data = await response.json();
      console.log("MISSION DATA:", data);
console.log("MISSION RESULT:", data.result);
      setOutput(data.result);
      saveMission(
  mission,
  data.result
);



      addLog("✅ Research completed");
      await new Promise((r) => setTimeout(r, 1000));

      addLog("📊 Analyst Agent evaluating findings...");
      await new Promise((r) => setTimeout(r, 1000));

      addLog("📝 Report Agent generating report...");
      await new Promise((r) => setTimeout(r, 1000));

     
      addLog("🎉 Mission completed successfully");
      setTimeout(() => {
  reportRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}, 500);
    } catch (error) {
      console.error(error);
      addLog("❌ Mission failed");
    }

    setRunning(false);
  };

  const agents = [
    {
      title: "Career Agent",
      description: "Monitoring growth opportunities",
      color: "text-green-400",
    },
    {
      title: "Learning Agent",
      description: "Planning skill development",
      color: "text-blue-400",
    },
    {
      title: "Productivity Agent",
      description: "Optimizing daily focus",
      color: "text-purple-400",
    },
    {
      title: "Opportunity Agent",
      description: "Searching for internships",
      color: "text-orange-400",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <DailyBriefing />

        {/* Hero Section */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            LifeOS AI
          </h1>

          <p className="text-xl text-zinc-400 max-w-3xl">
            Autonomous agents managing your career,
            learning, productivity, and opportunities.
          </p>

          {/* Status Bar */}
          <div className="flex flex-wrap gap-4 mt-8">
            <div className="rounded-full bg-green-500/20 px-4 py-2 text-green-400">
              ● 4 Agents Online
            </div>

            <div className="rounded-full bg-blue-500/20 px-4 py-2 text-blue-400">
              Gemini Connected
            </div>

            <div className="rounded-full bg-purple-500/20 px-4 py-2 text-purple-400">
              Mission Ready
            </div>
          </div>
        </div>

        {/* Agent Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
          {agents.map((agent, index) => (
            <motion.div
              key={index}
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2 + index * 0.3,
                repeat: Infinity,
              }}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 hover:border-zinc-600 transition"
            >
              <h2 className="text-xl font-semibold mb-3">
                {agent.title}
              </h2>

              <p className="text-zinc-400">
                {agent.description}
              </p>

              <div className={`mt-4 text-sm ${agent.color}`}>
                Active
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission Command */}
        <div
  
  className="mt-12 rounded-3xl border border-zinc-800 bg-zinc-950 p-8"
>
          <h2 className="text-3xl font-bold mb-4">
            Mission Command
          </h2>

          <p className="text-zinc-400 mb-6">
            Assign objectives to your autonomous AI workforce.
          </p>

          <textarea
            value={mission}
            onChange={(e) => setMission(e.target.value)}
            placeholder="Example: Find top AI internships, analyze required skills, and create a 30-day preparation roadmap."
            className="w-full h-40 rounded-2xl bg-zinc-900 border border-zinc-700 p-4 outline-none focus:border-white"
          />

          <button
            onClick={launchMission}
            disabled={running}
            className="mt-6 w-full md:w-auto px-8 py-3 rounded-xl bg-white text-black font-semibold hover:scale-105 transition disabled:opacity-50"
          >
            {running ? "Running Mission..." : "Launch Mission"}
          </button>
          {output && (
  <button
    onClick={() =>
      exportPDF(
        output.title,
        JSON.stringify(output, null, 2)
      )
    }
    className="ml-4 px-8 py-3 rounded-xl bg-blue-500 text-white font-semibold"
  >
    Export PDF
  </button>
)}
        </div>
<div className="mt-12 rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
  <h2 className="text-3xl font-bold mb-6">
    Agent Workflow
  </h2>

  <WorkflowGraph logs={logs} />
</div>
        {/* Mission Report */}
        <div
  
  className="mt-12 rounded-3xl border border-zinc-800 bg-zinc-950 p-8"
>
  <h2 className="text-3xl font-bold mb-6">
    Mission Report
  </h2>
  

          {/* Logs */}
          <div className="space-y-3 mb-8">
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-zinc-300 border-l-2 border-blue-500 pl-4"
              >
                {log}
              </motion.div>
            ))}
          </div>

          {/* Loading */}
          {running && (
            <div className="flex items-center gap-3 text-blue-400 mb-6">
              <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse" />
              AI agents are collaborating...
            </div>
          )}

          {/* Output */}
{output &&
 typeof output === "object" && (

  <div className="space-y-8">


{/* Overview Cards */}
<div className="grid md:grid-cols-3 gap-4">

  <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
    <div className="text-zinc-500 text-sm">
      Confidence
    </div>

    <div className="text-3xl font-bold text-green-400">
      {output.confidence}%
    </div>
  </div>

  <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
    <div className="text-zinc-500 text-sm">
      Difficulty
    </div>

    <div className="text-xl font-bold">
      {output.difficulty}
    </div>
  </div>

  <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
    <div className="text-zinc-500 text-sm">
      Timeline
    </div>

    <div className="text-xl font-bold">
      {output.timeline}
    </div>
  </div>

</div>

{/* Title & Summary */}
<div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">

  <h3 className="text-4xl font-bold mb-4">
    {output.title}
  </h3>

  <p className="text-zinc-400 leading-relaxed">
    {output.summary}
  </p>

</div>

{/* Tasks */}
{/* Tasks */}
<div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">

  <h4 className="text-2xl font-semibold mb-5">
    Tasks
  </h4>

  <div className="space-y-3">

    {Array.isArray(output?.tasks) &&
      output.tasks.map(
        (task: any, index: number) => (
          <div
            key={index}
            className="bg-zinc-800 rounded-xl p-4"
          >
            <div className="font-semibold text-blue-400 mb-1">
              Task {index + 1}
            </div>

            {typeof task === "string" ? (
              task
            ) : (
              <>
                {task.priority && (
                  <div className="text-yellow-400 text-sm mb-2">
                    Priority: {task.priority}
                  </div>
                )}

                <div>
                  {task.description}
                </div>
              </>
            )}
          </div>
        )
      )}

  </div>

</div>



{/* Skills */}
<div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">

  <h4 className="text-2xl font-semibold mb-5">
    Required Skills
  </h4>

  <div className="flex flex-wrap gap-3">

    {Array.isArray(output?.skills) &&
  output.skills.map(
      (skill: string, index: number) => (
        <span
          key={index}
          className="px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30"
        >
          {skill}
        </span>
      )
    )}

  </div>

</div>

{/* Recommendations */}
<div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">

  <h4 className="text-2xl font-semibold mb-5">
    Recommendations
  </h4>

  <div className="space-y-3">

    {Array.isArray(output?.recommendations) &&
  output.recommendations.map(
      (item: string, index: number) => (
        <div
          key={index}
          className="bg-zinc-800 rounded-xl p-4"
        >
          {item}
        </div>
      )
    )}

  </div>

</div>

{/* Outcome */}
<div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">

  <h4 className="text-2xl font-semibold mb-5">
    Expected Outcome
  </h4>

  <p className="text-zinc-300 leading-relaxed">
    {output.outcome}
  </p>

</div>


  </div>
)}
        </div> {/* Mission Report */}

      </div> {/* max-w-7xl */}

    </main>
  );
}
