import { Unit, UnitType } from "@/types"; // Menggunakan alias '@' yang dibuat Next.js

const API_BASE_URL = 'http://localhost:3001/api';

export const getUnits = async (): Promise<Unit[]> => {
    const response = await fetch(`${API_BASE_URL}/units`);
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