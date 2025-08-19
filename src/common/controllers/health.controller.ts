import { Controller, Get } from '@nestjs/common';
import { HealthService } from '../services/health.service';

@Controller()
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('health')
  async getHealth() {
    return this.healthService.getHealthCheck();
  }

  @Get('health/simple')
  getSimpleHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: '1.0.0'
    };
  }

  @Get('info')
  getInfo() {
    return this.healthService.getApiInfo();
  }

  @Get('status')
  getStatus() {
    const memoryUsage = process.memoryUsage();
    
    return {
      status: 'running',
      pid: process.pid,
      uptime: process.uptime(),
      memory: {
        rss: `${Math.round(memoryUsage.rss / 1024 / 1024)} MB`,
        heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)} MB`,
        heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)} MB`,
        external: `${Math.round(memoryUsage.external / 1024 / 1024)} MB`
      },
      cpu: {
        arch: process.arch,
        platform: process.platform
      },
      node_version: process.version,
      endpoints: {
        health: 'GET /health - Health check completo',
        info: 'GET /info - Información de la API',
        status: 'GET /status - Estado del sistema',
        seed: 'POST /seed - Poblar base de datos con datos de prueba'
      },
      timestamp: new Date().toISOString()
    };
  }
}
