import Fastify from 'fastify';
import cors from '@fastify/cors';
import unitRoutes from './routes/unit.routes';

const server = Fastify({
  logger: true,
});

server.register(cors, {
  origin: "http://localhost:3000",
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
});

// Route sederhana untuk cek server status
server.get('/health', async (request, reply) => {
  return { status: 'ok' };
});

// Daftarkan semua route unit di bawah prefix /api/units
server.register(unitRoutes, { prefix: '/api/units' });

const start = async () => {
  try {
    await server.listen({ port: 3001, host: '0.0.0.0' });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();