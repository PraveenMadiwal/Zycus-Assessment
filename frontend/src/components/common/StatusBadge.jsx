export default function StatusBadge({ status }) {

  const styles = {
    AVAILABLE: "bg-green-100 text-green-700",
    BUSY: "bg-yellow-100 text-yellow-700",
    OFFLINE: "bg-red-100 text-red-700",

    ASSIGNED: "bg-blue-100 text-blue-700",
    REASSIGNED: "bg-green-100 text-green-700",
    REASSIGNMENT_PENDING: "bg-orange-100 text-orange-700",

    PENDING: "bg-orange-100 text-orange-700",
    ACCEPTED: "bg-green-100 text-green-700",
    REJECTED: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100"}`}
    >
      {status}
    </span>
  );
}