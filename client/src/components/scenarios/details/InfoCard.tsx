function InfoCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#121019] p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-500">{label}</span>
        <span className="text-violet-300">{icon}</span>
      </div>
      <p className="mt-3 text-xl font-semibold capitalize">{value}</p>
    </div>
  );
}

export default InfoCard;