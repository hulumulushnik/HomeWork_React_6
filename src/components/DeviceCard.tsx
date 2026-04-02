// src/DeviceCard.tsx
import React from "react";
import type { Device } from "../types";
import StatusBadge from "./StatusBadge";

interface DeviceCardProps extends Device {
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const DeviceCard: React.FC<DeviceCardProps> = ({
  id,
  name,
  zone,
  type,
  status,
  description = "No description available",
  onDelete,
  onToggleStatus,
}) => {
  return (
    <article className={`device-card status-${status.toLowerCase()}`}>
      <h3>
        {name} {type === "camera" && "📹"} {type === "sensor" && "🌡️"}
      </h3>
      <p>
        <strong>Zone:</strong> {zone}
      </p>

      <div dangerouslySetInnerHTML={{ __html: description }} />

      <div className="card-actions">
        <StatusBadge status={status} />
        <button onClick={() => onToggleStatus(id)}>Toggle Status</button>
        <button onClick={() => onDelete(id)} style={{ color: "red" }}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default DeviceCard;
