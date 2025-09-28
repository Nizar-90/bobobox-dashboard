import { prismaMock } from '../tests/singleton'
import { updateUnitStatus } from './unit.service'
import { UnitStatus, UnitType } from '@prisma/client'

describe('updateUnitStatus service', () => {

  test('should successfully update status if the transition is valid', async () => {
    // 1. Arrange: Siapkan data palsu
    const mockUnit = {
      id: 'unit-123',
      name: 'Capsule-A01',
      type: UnitType.CAPSULE,
      status: UnitStatus.OCCUPIED,
      createdAt: new Date(),
      lastUpdated: new Date(),
    };
    
    // Beritahu mock prisma untuk mengembalikan unit ini saat findUnique dipanggil
    prismaMock.unit.findUnique.mockResolvedValue(mockUnit);

    // 2. Act: Jalankan fungsi yang mau diuji
    await updateUnitStatus('unit-123', UnitStatus.OCCUPIED);

    // 3. Assert: Pastikan fungsi yang benar dipanggil dengan data yang benar
    expect(prismaMock.unit.update).toHaveBeenCalledWith({
      where: { id: 'unit-123' },
      data: { status: UnitStatus.OCCUPIED },
    });
    expect(prismaMock.unit.update).toHaveBeenCalledTimes(1);
  });


  test('should THROW an error when trying to change status from OCCUPIED to AVAILABLE', async () => {
    // 1. Arrange: Siapkan data palsu dengan status OCCUPIED
    const mockUnit = {
      id: 'unit-123',
      name: 'Capsule-A01',
      type: UnitType.CAPSULE,
      status: UnitStatus.OCCUPIED,
      createdAt: new Date(),
      lastUpdated: new Date(),
    };
    prismaMock.unit.findUnique.mockResolvedValue(mockUnit);

    // 2. Act & 3. Assert: Harapkan fungsi ini GAGAL dan melempar error
    await expect(
      updateUnitStatus('unit-123', UnitStatus.AVAILABLE)
    ).rejects.toThrow('Unit cannot be changed from OCCUPIED to AVAILABLE directly.');

    
    expect(prismaMock.unit.update).not.toHaveBeenCalled();
  });

});