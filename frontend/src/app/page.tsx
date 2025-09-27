'use client';

import AddUnitForm from "@/components/AddUnitForm";
import StatusUpdater from "@/components/StatusUpdater";
import { getUnits } from "@/lib/api";
import { Unit } from "@/types";
import { useCallback, useEffect, useState } from "react";

export default function HomePage() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUnits = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getUnits();
      setUnits(data);
      setError(null);
    } catch (err) {
      setError('Failed to load units. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUnits();
  }, [fetchUnits]);

  return (
    <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '1rem' }}>
      <h1>Unit Management Dashboard</h1>
      <AddUnitForm onUnitAdded={fetchUnits} />
      <hr />
      <h2>Existing Units</h2>
      {loading && <p>Loading units...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && (
        units.length === 0 ? (
          <p>No units found. Try adding one.</p>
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
                  <td><StatusUpdater
                  unitId={unit.id}
                  currentStatus={unit.status}
                  onStatusUpdated={fetchUnits}
                /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      )}
    </main>
  );
}
