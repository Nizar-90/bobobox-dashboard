'use client';
import { UnitStatus } from "@/types";

const statusStyles: Record<UnitStatus, React.CSSProperties> = {
  AVAILABLE: { backgroundColor: 'var(--success-bg)', color: 'var(--success-text)' },
  OCCUPIED: { backgroundColor: 'var(--danger-bg)', color: 'var(--danger-text)' },
  CLEANING_IN_PROGRESS: { backgroundColor: 'var(--info-bg)', color: 'var(--info-text)' },
  MAINTENANCE_NEEDED: { backgroundColor: 'var(--warning-bg)', color: 'var(--warning-text)' },
};

const badgeStyle: React.CSSProperties = {
  padding: '0.25rem 0.6rem',
  borderRadius: '12px',
  fontWeight: 600,
  fontSize: '0.8rem',
  textTransform: 'capitalize'
};

export default function StatusBadge({ status }: { status: UnitStatus }) {
  return (
    <span style={{ ...badgeStyle, ...statusStyles[status] }}>
      {status.replace(/_/g, ' ').toLowerCase()}
    </span>
  );
}