// src/components/AddUnitForm.tsx
'use client';

import { createUnit } from '@/lib/api';
import { UnitType } from '@/types';
import { useState, FormEvent } from 'react';
import styles from '@/app/page.module.css';

interface AddUnitFormProps {
  onUnitAdded: () => void;
}

export default function AddUnitForm({ onUnitAdded }: AddUnitFormProps) {
    const [name, setName] = useState('');
    const [type, setType] = useState<UnitType>('CAPSULE');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!name) {
        setError('Name cannot be empty.');
        return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
        await createUnit({ name, type });
        // Reset form
        setName('');
        setType('CAPSULE');
        // Panggil fungsi callback
        onUnitAdded();
        } catch (err) {
        setError('Failed to add unit. Please try again.');
        } finally {
        setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
        <h2>Add New Unit</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="name">Unit Name: </label>
            <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isSubmitting}
            />
        </div>
        <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="type">Unit Type: </label>
            <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value as UnitType)}
            disabled={isSubmitting}
            >
            <option value="CAPSULE">Capsule</option>
            <option value="CABIN">Cabin</option>
            </select>
        </div>
        <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Adding...' : 'Add Unit'}
        </button>
        </form>
    );
}