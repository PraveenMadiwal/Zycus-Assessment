import { useCallback, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import DashboardLayout from "../components/layout/DashboardLayout";
import LoadingSpinner from "../components/common/LoadingSpinner";
import AgentTable from "../components/tables/AgentTable";
import agentService from "../services/agentService";

export default function Agents() {
  const [loading, setLoading] = useState(true);
  const [agents, setAgents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState("");

  const loadAgents = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      setError("");
      const res = await agentService.getAgents();
      setAgents(res.data ?? []);
    } catch (err) {
      console.error(err);
      setError("Unable to load agents. Please try again.");
      toast.error("Unable to load agents.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAgents();
  }, [loadAgents]);

  const filteredAgents = agents.filter((agent) => {
    const normalized = searchQuery.toLowerCase();
    return (
      agent.name?.toLowerCase().includes(normalized) ||
      agent.agentCode?.toLowerCase().includes(normalized) ||
      agent.status?.toLowerCase().includes(normalized)
    );
  });

  if (loading) {
    return (
      <DashboardLayout
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        notificationCount={0}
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
      notificationCount={0}
    >
      <div className="max-w-7xl mx-auto">
        {error && (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 mb-6">
            {error}
          </div>
        )}
        <AgentTable agents={filteredAgents} reload={() => loadAgents(false)} />
      </div>
    </DashboardLayout>
  );
}
