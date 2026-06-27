import { useCallback, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import DashboardLayout from "../components/layout/DashboardLayout";
import LoadingSpinner from "../components/common/LoadingSpinner";
import SuggestionTable from "../components/tables/SuggestionTable";
import suggestionService from "../services/suggestionService";

const suggestionFilters = [
  { value: "ALL", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "ACCEPTED", label: "Accepted" },
  { value: "REJECTED", label: "Rejected" },
];

export default function Suggestions() {
  const [loading, setLoading] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestionFilter, setSuggestionFilter] = useState("ALL");
  const [error, setError] = useState("");

  const loadSuggestions = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      setError("");
      const res = await suggestionService.getSuggestions();
      setSuggestions(res.data ?? []);
    } catch (err) {
      console.error(err);
      setError("Unable to load suggestions. Please try again.");
      toast.error("Unable to load suggestions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSuggestions();
  }, [loadSuggestions]);

  const pendingSuggestions = suggestions.filter((item) => item.status === "PENDING").length;

  const filteredSuggestions = suggestions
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
    .filter((item) => (suggestionFilter === "ALL" ? true : item.status === suggestionFilter));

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
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Suggestion Filter
          </label>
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

        {error && (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 mb-6">
            {error}
          </div>
        )}
        <SuggestionTable suggestions={filteredSuggestions} reload={() => loadSuggestions(false)} />
      </div>
    </DashboardLayout>
  );
}
