import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { createUnit, findAllUnits, updateUnitStatus, findUnitById  } from '../services/unit.service';
import { UnitStatus, UnitType } from '@prisma/client';

async function unitRoutes(server: FastifyInstance) {
  // Route untuk mengambil semua unit (dengan filter status)
  server.get('/', async (request: FastifyRequest, reply: FastifyReply) => {
    const query = request.query as { status?: UnitStatus, type?: UnitType };
    const units = await findAllUnits(query.status, query.type); // Likely error source
    return units;
  });

  server.get('/:id', async (request: FastifyRequest, reply: FastifyReply) => {
    const params = request.params as { id: string };
    try {
      const unit = await findUnitById(params.id);
      return unit;
    } catch (err: any) {
      const statusCode = err.statusCode || 500;
      reply.code(statusCode).send({ error: err.message });
    }
  });

  // Route untuk membuat unit baru
  server.post('/', async (request: FastifyRequest, reply: FastifyReply) => {
    // Seharusnya ada validasi di sini, tapi sederhanakan dulu
    const newUnit = await createUnit(request.body as any);
    reply.code(201); // 201 Created
    return newUnit;
  });

  server.put('/:id', async (request: FastifyRequest, reply: FastifyReply) => {
    const params = request.params as { id: string };
    const body = request.body as { status: UnitStatus };

    try {
      const updatedUnit = await updateUnitStatus(params.id, body.status);
      return updatedUnit;
    } catch (err: any) {
      // Kirim error ke client
      const statusCode = err.statusCode || 500;
      reply.code(statusCode).send({ error: err.message });
    }
  });
}

export default unitRoutes;