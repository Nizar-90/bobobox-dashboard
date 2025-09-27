export type UnitType = "CAPSULE" | "CABIN";

export type UnitStatus = "AVAILABLE" | "OCCUPIED" | "CLEANING_IN_PROGRESS" | "MAINTENANCE_NEEDED";

export interface Unit {
    id: string;
    name: string;
    type: UnitType;
    status: UnitStatus;
    createdAt: string; // ISO date string
    lastUpdated: string; // ISO date string
}