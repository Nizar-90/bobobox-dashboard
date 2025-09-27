'use client';

import AddUnitForm from "@/components/AddUnitForm";
import StatusUpdater from "@/components/StatusUpdater";
import { getUnits } from "@/lib/api";
import { Unit, UnitStatus, UnitType } from "@/types";
import { useCallback, useEffect, useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import styles from './page.module.css';
import UnitDetailModal from '@/components/UnitDetailModal';

export default function HomePage() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);

  // State untuk filter
  const [statusFilter, setStatusFilter] = useState<UnitStatus | 'ALL'>('ALL');
  const [typeFilter, setTypeFilter] = useState<UnitType | 'ALL'>('ALL');

  const handleViewDetails = (unitId: string) => {
    setSelectedUnitId(unitId);
  };

    const handleCloseModal = () => {
    setSelectedUnitId(null);
  };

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

      <div className={styles.form}>
        <AddUnitForm onUnitAdded={fetchUnits} />
      </div>

      {/* Bagian Filter */}
      <div className={styles.filters}>
        {/* <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}> */}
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
        {/* </div> */}
      </div>

      <h2>Existing Units</h2>
      {loading && <p>Loading units...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && (
        units.length === 0 ? (
          <p>No units found with the current filters.</p>
        ) : (
          <div className={styles.tableWrapper}> 
            <table className={styles.unitTable}>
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
                    <td><button 
                    onClick={() => handleViewDetails(unit.id)}
                    style={{ background: 'none', border: 'none', color: '#0056b3', fontWeight: 600, cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                  >
                    {unit.name}
                  </button></td>
                    <td>{unit.type}</td>
                    <td><StatusBadge status={unit.status} /></td>
                    <td>
                      <StatusUpdater
                        unitId={unit.id}
                        currentStatus={unit.status}
                        onStatusUpdated={() => {
                          fetchUnits();
                          // Jika modal yang sedang terbuka adalah unit yang diupdate, tutup modalnya
                          if (selectedUnitId === unit.id) {
                            handleCloseModal();
                          }
                        }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
      {selectedUnitId && (
        <UnitDetailModal unitId={selectedUnitId} onClose={handleCloseModal} />
      )}
    </main>
  );
}