import { useState } from "react";
import {
  UserCircle2,
  WifiOff,
  Loader2,
  Package,
  CircleCheck,
  CircleAlert,
} from "lucide-react";
import Swal from "sweetalert2";
import { toast } from "react-hot-toast";

import agentService from "../../services/agentService";
import StatusBadge from "../common/StatusBadge";
import EmptyState from "../common/EmptyState";

export default function AgentTable({ agents = [], reload }) {
  const [loadingId, setLoadingId] = useState(null);

  const markOffline = async (agentId) => {
    const confirmation = await Swal.fire({
      title: "Mark agent offline",
      text: "This will trigger the reassignment engine and generate new suggestions.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, mark offline",
      cancelButtonText: "Cancel",
    });

    if (!confirmation.isConfirmed) {
      return;
    }

    try {
      setLoadingId(agentId);
      await agentService.updateAgentStatus(agentId, "OFFLINE");
      await reload();
      toast.success("Agent marked offline and reassignment started.");
    } catch (error) {
      console.error(error);
      toast.error("Unable to update agent status.");
    } finally {
      setLoadingId(null);
    }
  };

  if (agents.length === 0) {
    return (
      <section className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-8 py-6 border-b bg-gradient-to-r from-slate-900 to-slate-800">
          <h2 className="text-2xl font-bold text-white">Delivery Agents</h2>
        </div>
        <EmptyState
          title="No agents available"
          description="New delivery agents will appear here once they are registered in the backend system."
          icon={UserCircle2}
        />
      </section>
    );
  }

  return (
    <section className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="flex flex-col gap-4 px-8 py-6 border-b bg-gradient-to-r from-slate-900 to-slate-800 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <UserCircle2 size={28} />
            Delivery Agents
          </h2>
          <p className="text-slate-300 mt-1">
            Monitor delivery partners and trigger automatic reassignment.
          </p>
        </div>
        <div className="rounded-3xl bg-blue-600 px-5 py-2 text-white font-semibold shadow-sm">
          {agents.length} Agents
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-slate-100">
            <tr className="text-left text-slate-700">
              <th className="px-6 py-4">Agent</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Active Orders</th>
              <th className="px-6 py-4">Availability</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {agents.map((agent) => (
              <tr
                key={agent.id}
                className="border-b last:border-none transition hover:bg-slate-50"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <UserCircle2 size={28} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{agent.name}</h3>
                      <p className="text-sm text-slate-500">{agent.agentCode}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <StatusBadge status={agent.status} />
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Package size={18} className="text-slate-500" />
                    <span className="font-semibold">{agent.activeOrderCount}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  {agent.status === "AVAILABLE" ? (
                    <div className="flex items-center gap-2 text-green-600 font-medium">
                      <CircleCheck size={18} />
                      Available
                    </div>
                  ) : agent.status === "BUSY" ? (
                    <div className="flex items-center gap-2 text-yellow-600 font-medium">
                      <CircleAlert size={18} />
                      Busy
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-red-600 font-medium">
                      <WifiOff size={18} />
                      Offline
                    </div>
                  )}
                </td>
                <td className="px-6 py-5 text-center">
                  {agent.status !== "OFFLINE" ? (
                    <button
                      type="button"
                      onClick={() => markOffline(agent.id)}
                      disabled={loadingId === agent.id}
                      className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-white font-semibold shadow-md transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loadingId === agent.id ? (
                        <Loader2 className="animate-spin" size={18} />
                      ) : (
                        <WifiOff size={18} />
                      )}
                      Mark Offline
                    </button>
                  ) : (
                    <span className="text-slate-400 italic">No Action</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

