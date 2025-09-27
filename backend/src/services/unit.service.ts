import prisma from '../db';
import { UnitStatus, UnitType } from '@prisma/client'; // Impor tipe dari Prisma

// Tipe data untuk membuat unit baru
export interface CreateUnitPayload {
    name: string;
    type: UnitType; // Menggunakan enum dari Prisma untuk type safety
}

export const findAllUnits = async (status?: UnitStatus, type?: UnitType) => {
    if (status) {
        return prisma.unit.findMany({
            where: { status: status },
        });
    }
    else if (type) {
        return prisma.unit.findMany({
            where: { type: type },
        });
    }
    return prisma.unit.findMany();
};

export const findUnitById = async (id: string) => {
    const unit = await prisma.unit.findUnique({
        where: { id: id },
    });

    if (!unit) {
        const err = new Error('Unit with that ID not found');
        (err as any).statusCode = 404; // 404 Not Found
        throw err;
    }
    return unit;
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

export const updateUnitStatus = async (id: string, status: UnitStatus) => {
  // 1. Ambil status unit saat ini dari database
  const currentUnit = await prisma.unit.findUnique({
    where: { id: id },
  });

  if (!currentUnit) {
    throw new Error('Unit not found'); // Atau handle error dengan cara lain
  }

  // 2. Terapkan ATURAN BISNIS INTI
  if (currentUnit.status === 'OCCUPIED' && status === 'AVAILABLE') {
    // Jika aturan dilanggar, lemparkan error spesifik
    const err = new Error('Unit cannot be changed from OCCUPIED to AVAILABLE directly.');
    (err as any).statusCode = 400; // Tambahkan status code untuk ditangkap di route
    throw err;
  }

  // 3. Jika valid, update status di database
  return prisma.unit.update({
    where: { id: id },
    data: { status: status },
  });
};