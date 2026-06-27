import {
  Users,
  Package,
  BrainCircuit,
  Cpu,
} from "lucide-react";

import StatCard from "./StatCard";

export default function DashboardStats({
  agents = [],
  orders = [],
  suggestions = [],
  strategy,
}) {
  const pendingSuggestions = suggestions.filter(
    (item) => item.status === "PENDING"
  ).length;

  const strategyLabel =
    typeof strategy === "object" && strategy !== null
      ? strategy.strategy ?? JSON.stringify(strategy)
      : strategy;

  return (
    <div className="grid gap-6 mb-8 sm:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Delivery Agents"
        value={agents.length}
        subtitle="Currently Registered"
        color="bg-blue-600"
        icon={<Users size={30} />}
      />

      <StatCard
        title="Orders"
        value={orders.length}
        subtitle="Total Active Orders"
        color="bg-green-600"
        icon={<Package size={30} />}
      />

      <StatCard
        title="Pending Suggestions"
        value={pendingSuggestions}
        subtitle="Waiting For Approval"
        color="bg-orange-500"
        icon={<BrainCircuit size={30} />}
      />

      <StatCard
        title="Routing Strategy"
        value={strategyLabel}
        subtitle="Current routing strategy"
        color="bg-violet-600"
        icon={<Cpu size={30} />}
      />

    </div>
  );
}