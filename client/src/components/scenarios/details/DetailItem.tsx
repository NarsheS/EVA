function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/[0.05] pb-3 last:border-0 last:pb-0">
      <span className="text-xs text-zinc-500">{label}</span>
      <span className="text-right text-xs text-zinc-300">{value}</span>
    </div>
  );
}

export default DetailItem;