'use client';

import { updateUnitStatus } from '@/lib/api';
import { UnitStatus } from '@/types';
import { useState } from 'react';

interface StatusUpdaterProps {
  unitId: string;
  currentStatus: UnitStatus;
  onStatusUpdated: () => void;
}

const allStatuses: UnitStatus[] = [
  "AVAILABLE",
  "OCCUPIED",
  "CLEANING_IN_PROGRESS",
  "MAINTENANCE_NEEDED"
];

export default function StatusUpdater({ unitId, currentStatus, onStatusUpdated }: StatusUpdaterProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = async (newStatus: UnitStatus) => {
    if (newStatus === currentStatus) return; // Tidak ada perubahan, jangan lakukan apa-apa

    setIsLoading(true);
    try {
      await updateUnitStatus(unitId, newStatus);
      // Beritahu parent component untuk refresh data
      onStatusUpdated();
    } catch (error: any) {
      // Tampilkan pesan error dari backend!
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <select
      value={currentStatus}
      onChange={(e) => handleChange(e.target.value as UnitStatus)}
      disabled={isLoading}
      style={{ padding: '5px' }}
    >
      {allStatuses.map(status => (
        <option key={status} value={status}>
          {status.replace(/_/g, ' ')}
        </option>
      ))}
    </select>
  );
}