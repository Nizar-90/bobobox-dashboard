'use client';

import { getUnitById } from "@/lib/api";
import { Unit } from "@/types";
import { useEffect, useState } from "react";
import StatusBadge from "./StatusBadge";
import styles from './UnitDetailModal.module.css';

interface UnitDetailModalProps {
  unitId: string;
  onClose: () => void;
}

export default function UnitDetailModal({ unitId, onClose }: UnitDetailModalProps) {
  const [unit, setUnit] = useState<Unit | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formattedDates, setFormattedDates] = useState({ createdAt: '', lastUpdated: '' });

  useEffect(() => {
    const fetchUnit = async () => {
      try {
        setLoading(true);
        const data = await getUnitById(unitId);
        setUnit(data);
        setFormattedDates({
            createdAt: new Date(data.createdAt).toLocaleString(),
            lastUpdated: new Date(data.lastUpdated).toLocaleString()
        });
      } catch (err) {
        setError('Could not find unit.');
      } finally {
        setLoading(false);
      }
    };
    fetchUnit();
  }, [unitId]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>&times;</button>
        {loading && <p>Loading details...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {unit && (
          <>
            <h2>Unit Detail: {unit.name}</h2>
            <div className={styles.item}>
                <span className={styles.label}>Unit ID:</span> {unit.id}
            </div>
            <div className={styles.item}>
                <span className={styles.label}>Name:</span> {unit.name}
            </div>
            <div className={styles.item}>
                <span className={styles.label}>Type:</span> {unit.type}
            </div>
            <div className={styles.item}>
                <span className={styles.label}>Status:</span> <StatusBadge status={unit.status} />
            </div>
            <div className={styles.item}>
                <span className={styles.label}>Created At:</span> {formattedDates.createdAt}
            </div>
            <div className={styles.item}>
                <span className={styles.label}>Last Updated:</span> {formattedDates.lastUpdated}
            </div>
          </>
        )}
      </div>
    </div>
  );
}