import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import LoadingSpinner from "../components/common/LoadingSpinner";
import StrategySelector from "../components/common/StrategySelector";
import AgentTable from "../components/tables/AgentTable";
import OrderTable from "../components/tables/OrderTable";
import SuggestionTable from "../components/tables/SuggestionTable";
import DashboardStats from "../components/dashboard/DashboardStats";
import DashboardLayout from "../components/layout/DashboardLayout";
import agentService from "../services/agentService";
import orderService from "../services/orderService";
import suggestionService from "../services/suggestionService";
import adminService from "../services/adminService";
import usePolling from "../hooks/usePolling";

const suggestionFilters = [
  { value: "ALL", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "ACCEPTED", label: "Accepted" },
  { value: "REJECTED", label: "Rejected" },
];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [agents, setAgents] = useState([]);
  const [orders, setOrders] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [strategy, setStrategy] = useState("RULE_BASED");
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestionFilter, setSuggestionFilter] = useState("ALL");
  const [error, setError] = useState("");
  const [lastRefreshed, setLastRefreshed] = useState(null);

  const loadDashboard = useCallback(
    async (showLoading = true) => {
      try {
        if (showLoading) {
          setLoading(true);
        }

        setError("");

        const [agentRes, orderRes, suggestionRes, strategyRes] = await Promise.all([
          agentService.getAgents(),
          orderService.getOrders(),
          suggestionService.getSuggestions(),
          adminService.getRoutingStrategy(),
        ]);

        setAgents(agentRes.data ?? []);
        setOrders(orderRes.data ?? []);
        setSuggestions(suggestionRes.data ?? []);
        setStrategy(strategyRes.data?.strategy ?? strategyRes.data ?? "RULE_BASED");
        setLastRefreshed(new Date());
      } catch (loadError) {
        console.error(loadError);
        setError("Unable to refresh dashboard data. Please try again.");
        toast.error("Unable to refresh dashboard data.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  usePolling(loadDashboard, 5000);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleStrategyChange = async (value) => {
    const previousStrategy = strategy;
    setStrategy(value);

    try {
      await adminService.updateRoutingStrategy(value);
      await loadDashboard(false);
      toast.success("Routing strategy updated.");
    } catch (strategyError) {
      console.error(strategyError);
      setStrategy(previousStrategy);
      toast.error("Unable to update routing strategy.");
    }
  };

  const filteredAgents = useMemo(
    () =>
      agents.filter((agent) => {
        const normalized = searchQuery.toLowerCase();
        return (
          agent.name?.toLowerCase().includes(normalized) ||
          agent.agentCode?.toLowerCase().includes(normalized) ||
          agent.status?.toLowerCase().includes(normalized)
        );
      }),
    [agents, searchQuery]
  );

  const filteredOrders = useMemo(
    () =>
      orders.filter((order) => {
        const normalized = searchQuery.toLowerCase();
        return (
          order.orderCode?.toLowerCase().includes(normalized) ||
          order.description?.toLowerCase().includes(normalized) ||
          order.assignedAgent?.name?.toLowerCase().includes(normalized) ||
          order.assignedAgent?.agentCode?.toLowerCase().includes(normalized) ||
          order.status?.toLowerCase().includes(normalized)
        );
      }),
    [orders, searchQuery]
  );

  const filteredSuggestions = useMemo(
    () =>
      suggestions
        .filter((item) => {
          if (!searchQuery) return true;
          const normalized = searchQuery.toLowerCase();
          return (
            item.order?.orderCode?.toLowerCase().includes(normalized) ||
            item.recommendedAgent?.name?.toLowerCase().includes(normalized) ||
            item.recommendedAgent?.agentCode?.toLowerCase().includes(normalized) ||
            item.strategyUsed?.toLowerCase().includes(normalized) ||
            item.reasoning?.toLowerCase().includes(normalized)
          );
        })
        .filter((item) => (suggestionFilter === "ALL" ? true : item.status === suggestionFilter)),
    [suggestions, searchQuery, suggestionFilter]
  );

  const pendingSuggestions = suggestions.filter((item) => item.status === "PENDING").length;

  if (loading) {
    return (
      <DashboardLayout
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        notificationCount={pendingSuggestions}
      >
        <div className="min-h-[calc(100vh-128px)] flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
      notificationCount={pendingSuggestions}
    >
      <div className="max-w-7xl mx-auto">
        <DashboardHeader />

        <DashboardStats
          agents={agents}
          orders={orders}
          suggestions={suggestions}
          strategy={strategy}
        />

        <div className="grid gap-4 xl:grid-cols-[1fr_auto] items-center mb-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Routing Strategy</label>
              <StrategySelector strategy={strategy} onChange={handleStrategyChange} />
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Suggestion Filter</label>
              <select
                value={suggestionFilter}
                onChange={(event) => setSuggestionFilter(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                {suggestionFilters.map((filter) => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <button
              type="button"
              onClick={() => loadDashboard(true)}
              className="inline-flex items-center justify-center rounded-3xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Refresh Dashboard
            </button>
            <span className="text-sm text-slate-500">
              Last updated {lastRefreshed?.toLocaleTimeString() ?? "—"}
            </span>
          </div>
        </div>

        {error && (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 mb-6">
            {error}
          </div>
        )}

        <div className="space-y-8">
          <AgentTable agents={filteredAgents} reload={() => loadDashboard(false)} />
          <OrderTable orders={filteredOrders} />
          <SuggestionTable suggestions={filteredSuggestions} reload={() => loadDashboard(false)} />
        </div>
      </div>
    </DashboardLayout>
  );
}
