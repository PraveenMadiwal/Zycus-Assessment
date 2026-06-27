import { useEffect, useState } from "react";
import { CalendarDays, Clock3, Truck } from "lucide-react";

export default function DashboardHeader() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 rounded-3xl p-8 text-white mb-8 shadow-xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold flex flex-col gap-4 sm:flex-row sm:items-center">
            <Truck size={38} />
            Delivery Reassignment Engine
          </h1>
          <p className="mt-4 text-blue-100 max-w-2xl">
            Live logistics insights for AI-powered delivery reassignment and operations management.
          </p>
        </div>

        <div className="grid gap-3 rounded-3xl border border-white/20 bg-white/10 p-5 text-right shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-end gap-3 text-sm text-blue-100">
            <CalendarDays size={18} />
            {now.toLocaleDateString()}
          </div>
          <div className="flex items-center justify-end gap-3 text-sm text-blue-100">
            <Clock3 size={18} />
            {now.toLocaleTimeString()}
          </div>
          <div className="text-right text-sm font-semibold text-white/90">
            Project: Delivery Reassignment Engine
          </div>
        </div>
      </div>
    </div>
  );
}
