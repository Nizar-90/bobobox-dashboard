import prisma from '../db';
import { UnitStatus, UnitType } from '@prisma/client'; // Impor tipe dari Prisma

// Tipe data untuk membuat unit baru
export interface CreateUnitPayload {
    name: string;
    type: UnitType; // Menggunakan enum dari Prisma untuk type safety
}

export const findAllUnits = async (status?: UnitStatus) => {
    if (status) {
        return prisma.unit.findMany({
            where: { status: status },
        });
    }
    return prisma.unit.findMany();
};

export const createUnit = async (payload: CreateUnitPayload) => {
    return prisma.unit.create({
        data: {
            name: payload.name,
            type: payload.type,
            // Status default sudah diatur di schema.prisma, jadi tidak perlu diisi di sini
        },
    });
};