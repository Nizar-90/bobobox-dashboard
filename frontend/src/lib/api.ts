import { Unit, UnitType, UnitStatus } from "@/types"; // Menggunakan alias '@' yang dibuat Next.js

const API_BASE_URL = 'http://localhost:3001/api';

export const getUnits = async (filters: { status?: UnitStatus | 'ALL'; type?: UnitType | 'ALL' }): Promise<Unit[]> => {
    const params = new URLSearchParams();

    if (filters.status && filters.status !== 'ALL') {
        params.append('status', filters.status);
    }
    if (filters.type && filters.type !== 'ALL') {
        params.append('type', filters.type);
    }

    const response = await fetch(`${API_BASE_URL}/units?${params.toString()}`);

    if (!response.ok) {
        throw new Error('Failed to fetch units');
    }
    return response.json();
};

export const createUnit = async (
    newUnit: { name: string; type: UnitType }
): Promise<Unit> => {
    const response = await fetch(`${API_BASE_URL}/units`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(newUnit),
    });

    if (!response.ok) {
        throw new Error('Failed to create unit');
    }
    return response.json();
};

export const updateUnitStatus = async (id: string, status: UnitStatus): Promise<Unit> => {
    const response = await fetch(`${API_BASE_URL}/units/${id}`, {
        method: 'PUT',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
    });

    if (!response.ok) {
        // Jika error, coba baca pesan error dari backend
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update status');
    }
    return response.json();
};

export const getUnitById = async (id: string): Promise<Unit> => {
    const response = await fetch(`${API_BASE_URL}/units/${id}`);
    if (!response.ok) {
        throw new Error('Failed to fetch unit details');
    }
    return response.json();
};