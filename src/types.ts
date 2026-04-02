// src/types.ts
export type DeviceStatus = "Online" | "Offline" | "Warning";
export type DeviceType = "camera" | "sensor" | "lamp";

export interface Device {
  id: string;
  name: string;
  zone: string;
  type: DeviceType;
  status: DeviceStatus;
  description: string;
}
