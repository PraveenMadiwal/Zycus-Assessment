import {
  Package,
  User,
  Clock3,
  CircleDashed,
  CheckCircle2,
  RefreshCcw,
} from "lucide-react";

import StatusBadge from "../common/StatusBadge";

export default function OrderTable({ orders = [] }) {

  return (

    <section className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

      {/* ================= Header ================= */}

      <div className="flex justify-between items-center px-8 py-6 bg-gradient-to-r from-blue-700 to-blue-600">

        <div>

          <h2 className="text-2xl font-bold text-white flex items-center gap-3">

            <Package size={28} />

            Delivery Orders

          </h2>

          <p className="text-blue-100 mt-1">

            Track assigned, pending and completed deliveries.

          </p>

        </div>

        <div className="bg-white/20 text-white rounded-xl px-5 py-2 font-semibold">

          {orders.length} Orders

        </div>

      </div>

      {/* ================= Empty ================= */}

      {orders.length === 0 && (

        <div className="flex flex-col items-center justify-center py-16">

          <Package
            size={60}
            className="text-slate-300"
          />

          <h3 className="text-xl font-semibold mt-4">

            No Orders Available

          </h3>

          <p className="text-slate-500">

            Orders will appear here once created.

          </p>

        </div>

      )}

      {/* ================= Table ================= */}

      {orders.length > 0 && (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr className="text-left text-slate-700">

                <th className="px-6 py-4">
                  Order
                </th>

                <th className="px-6 py-4">
                  Assigned Agent
                </th>

                <th className="px-6 py-4">
                  Description
                </th>

                <th className="px-6 py-4">
                  Status
                </th>

                <th className="px-6 py-4">
                  Progress
                </th>

              </tr>

            </thead>

            <tbody>

              {orders.map((order) => (

                <tr
                  key={order.id}
                  className="border-b hover:bg-slate-50 transition-all duration-200"
                >

                  {/* Order */}

                  <td className="px-6 py-5">

                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-xl bg-blue-100 flex justify-center items-center">

                        <Package
                          className="text-blue-600"
                          size={22}
                        />

                      </div>

                      <div>

                        <h3 className="font-semibold text-slate-900">

                          {order.orderCode}

                        </h3>

                        <p className="text-sm text-slate-500">

                          #{order.id}

                        </p>

                      </div>

                    </div>

                  </td>

                  {/* Agent */}

                  <td className="px-6 py-5">

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">

                        <User
                          size={18}
                          className="text-green-600"
                        />

                      </div>

                      <div>

                        <p className="font-semibold">

                          {order.assignedAgent?.name ?? "Not Assigned"}

                        </p>

                        <p className="text-sm text-slate-500">

                          {order.assignedAgent?.agentCode}

                        </p>

                      </div>

                    </div>

                  </td>

                  {/* Description */}

                  <td className="px-6 py-5">

                    <div className="max-w-xs">

                      <p className="text-slate-700 line-clamp-2">

                        {order.description}

                      </p>

                    </div>

                  </td>

                  {/* Status */}

                  <td className="px-6 py-5">

                    <StatusBadge status={order.status} />

                  </td>

                  {/* Progress */}

                  <td className="px-6 py-5">

                    {order.status === "ASSIGNED" && (

                      <div className="flex items-center gap-2 text-blue-600 font-medium">

                        <Clock3 size={18} />

                        Assigned

                      </div>

                    )}

                    {order.status === "REASSIGNMENT_PENDING" && (

                      <div className="flex items-center gap-2 text-orange-600 font-medium">

                        <RefreshCcw
                          size={18}
                          className="animate-spin"
                        />

                        Auto Re-planning

                      </div>

                    )}

                    {order.status === "REASSIGNED" && (

                      <div className="flex items-center gap-2 text-green-600 font-medium">

                        <CircleDashed size={18} />

                        Reassigned

                      </div>

                    )}

                    {order.status === "DELIVERED" && (

                      <div className="flex items-center gap-2 text-emerald-600 font-medium">

                        <CheckCircle2 size={18} />

                        Delivered

                      </div>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </section>

  );

}