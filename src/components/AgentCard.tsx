type Props = {
  title: string;
  status: string;
};

export default function AgentCard({
  title,
  status,
}: Props) {
  return (
    <div className="rounded-2xl border border-zinc-800 p-6">
      <h3 className="font-semibold">
        {title}
      </h3>

      <p className="text-sm text-green-400 mt-3">
        {status}
      </p>
    </div>
  );
}