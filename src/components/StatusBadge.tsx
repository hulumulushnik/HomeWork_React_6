import type { DeviceStatus } from "../types";

interface StatusBadgeProps {
  status: DeviceStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const statusColors: Record<DeviceStatus, string> = {
    Online: "#28a745",
    Offline: "#dc3545",
    Warning: "#ffc107",
  };

  return (
    <span
      style={{
        backgroundColor: statusColors[status],
        color: "#fff",
        padding: "4px 8px",
        borderRadius: "4px",
        fontSize: "0.8rem",
      }}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
