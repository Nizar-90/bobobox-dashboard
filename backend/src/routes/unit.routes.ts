import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { createUnit, findAllUnits } from '../services/unit.service';
import { UnitStatus } from '@prisma/client';

async function unitRoutes(server: FastifyInstance) {
  // Route untuk mengambil semua unit (dengan filter status)
  server.get('/', async (request: FastifyRequest, reply: FastifyReply) => {
    const query = request.query as { status?: UnitStatus };
    const units = await findAllUnits(query.status);
    return units;
  });

  // Route untuk membuat unit baru
  server.post('/', async (request: FastifyRequest, reply: FastifyReply) => {
    // Seharusnya ada validasi di sini, tapi kita sederhanakan dulu
    const newUnit = await createUnit(request.body as any);
    reply.code(201); // 201 Created
    return newUnit;
  });
}

export default unitRoutes;