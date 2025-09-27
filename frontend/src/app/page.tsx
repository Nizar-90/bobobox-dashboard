'use client';

import AddUnitForm from "@/components/AddUnitForm";
import StatusUpdater from "@/components/StatusUpdater";
import { getUnits } from "@/lib/api";
import { Unit, UnitStatus, UnitType } from "@/types";
import { useCallback, useEffect, useState } from "react";

export default function HomePage() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State baru untuk filter
  const [statusFilter, setStatusFilter] = useState<UnitStatus | 'ALL'>('ALL');
  const [typeFilter, setTypeFilter] = useState<UnitType | 'ALL'>('ALL');

  const fetchUnits = useCallback(async () => {
    try {
      setLoading(true);
      // Kirim state filter saat mengambil data
      const data = await getUnits({ status: statusFilter, type: typeFilter });
      setUnits(data);
      setError(null);
    } catch (err) {
      setError('Failed to load units. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, typeFilter]); // Tambahkan filter sebagai dependency

  useEffect(() => {
    fetchUnits();
  }, [fetchUnits]);

  return (
    <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '1rem' }}>
      <h1>Unit Management Dashboard</h1>
      <AddUnitForm onUnitAdded={fetchUnits} />
      <hr style={{ margin: '2rem 0' }}/>

      {/* Bagian Filter */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <label htmlFor="status-filter">Filter by Status: </label>
          <select 
            id="status-filter" 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value as UnitStatus | 'ALL')}
          >
            <option value="ALL">All</option>
            <option value="AVAILABLE">Available</option>
            <option value="OCCUPIED">Occupied</option>
            <option value="CLEANING_IN_PROGRESS">Cleaning In Progress</option>
            <option value="MAINTENANCE_NEEDED">Maintenance Needed</option>
          </select>
        </div>
        <div>
          <label htmlFor="type-filter">Filter by Type: </label>
          <select 
            id="type-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as UnitType | 'ALL')}
          >
            <option value="ALL">All</option>
            <option value="CAPSULE">Capsule</option>
            <option value="CABIN">Cabin</option>
          </select>
        </div>
      </div>

      <h2>Existing Units</h2>
      {/* ... sisa dari JSX (tabel, loading, error) biarkan sama seperti sebelumnya ... */}
      {loading && <p>Loading units...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && (
        units.length === 0 ? (
          <p>No units found with the current filters.</p>
        ) : (
          <table border={1} style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {units.map((unit) => (
                <tr key={unit.id}>
                  <td>{unit.name}</td>
                  <td>{unit.type}</td>
                  <td>{unit.status}</td>
                  <td>
                    <StatusUpdater
                      unitId={unit.id}
                      currentStatus={unit.status}
                      onStatusUpdated={fetchUnits}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      )}
    </main>
  );
}