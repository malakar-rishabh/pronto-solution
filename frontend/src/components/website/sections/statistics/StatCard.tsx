import {
  Leaf,
  UsersRound,
  Sun,
} from "lucide-react";

const icons = {
  leaf: Leaf,
  users: UsersRound,
  solar: Sun,
};

interface StatCardProps {
  value: string;
  label: string;
  icon: keyof typeof icons;
}

export default function StatCard({
  value,
  label,
  icon,
}: StatCardProps) {
  const Icon = icons[icon];

  return (
    <div className="stat-card">
      <Icon size={42} strokeWidth={1.6} />

      <div>
        <h3>{value}</h3>
        <p>{label}</p>
      </div>
    </div>
  );
}