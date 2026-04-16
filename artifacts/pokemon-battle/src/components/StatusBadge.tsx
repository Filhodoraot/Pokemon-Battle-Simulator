import type { StatusCondition } from "../data/types";

interface StatusBadgeProps {
  status: StatusCondition;
}

const STATUS_LABELS: Record<NonNullable<StatusCondition>, string> = {
  burn: "BRN",
  paralysis: "PAR",
  poison: "PSN",
  badly_poisoned: "TOX",
  sleep: "SLP",
  freeze: "FRZ",
  faint: "FNT",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  if (!status || status === "faint") return null;
  const cls = `status-${status}`;
  return (
    <span
      className={`${cls} text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-widest`}
      data-testid={`status-badge-${status}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
