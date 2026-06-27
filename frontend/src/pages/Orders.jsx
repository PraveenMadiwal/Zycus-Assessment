import { useCallback, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import DashboardLayout from "../components/layout/DashboardLayout";
import LoadingSpinner from "../components/common/LoadingSpinner";
import OrderTable from "../components/tables/OrderTable";
import orderService from "../services/orderService";

export default function Orders() {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState("");

  const loadOrders = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      setError("");
      const res = await orderService.getOrders();
      setOrders(res.data ?? []);
    } catch (err) {
      console.error(err);
      setError("Unable to load orders. Please try again.");
      toast.error("Unable to load orders.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const filteredOrders = orders.filter((order) => {
    const normalized = searchQuery.toLowerCase();
    return (
      order.orderCode?.toLowerCase().includes(normalized) ||
      order.description?.toLowerCase().includes(normalized) ||
      order.assignedAgent?.name?.toLowerCase().includes(normalized) ||
      order.assignedAgent?.agentCode?.toLowerCase().includes(normalized) ||
      order.status?.toLowerCase().includes(normalized)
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
        <OrderTable orders={filteredOrders} />
      </div>
    </DashboardLayout>
  );
}
