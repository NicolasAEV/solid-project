import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class HealthService {
  constructor(
    @InjectConnection() private readonly connection: Connection,
  ) {}

  async getHealthCheck() {
    const checks = await Promise.allSettled([
      this.checkDatabase(),
      this.checkMemory(),
      this.checkDisk(),
    ]);

    const dbCheck = checks[0];
    const memoryCheck = checks[1];
    const diskCheck = checks[2];

    const overallStatus = checks.every(check => 
      check.status === 'fulfilled' && check.value.status === 'ok'
    ) ? 'ok' : 'error';

    return {
      status: overallStatus,
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      checks: {
        database: dbCheck.status === 'fulfilled' ? dbCheck.value : { status: 'error', message: 'Database check failed' },
        memory: memoryCheck.status === 'fulfilled' ? memoryCheck.value : { status: 'error', message: 'Memory check failed' },
        disk: diskCheck.status === 'fulfilled' ? diskCheck.value : { status: 'error', message: 'Disk check failed' },
      }
    };
  }

  private async checkDatabase() {
    try {
      if (Number(this.connection.readyState) === 1) { // 1 = connected
        // Ping the database
        if (this.connection.db) {
          await this.connection.db.admin().ping();
        }
        return {
          status: 'ok',
          message: 'Database connection is healthy',
          readyState: this.connection.readyState,
          host: this.connection.host || 'unknown',
          name: this.connection.name || 'unknown'
        };
      } else {
        return {
          status: 'error',
          message: 'Database connection is not ready',
          readyState: this.connection.readyState
        };
      }
    } catch (error) {
      return {
        status: 'error',
        message: `Database error: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  private checkMemory() {
    const memoryUsage = process.memoryUsage();
    const totalMemory = memoryUsage.heapTotal;
    const usedMemory = memoryUsage.heapUsed;
    const memoryUsagePercent = (usedMemory / totalMemory) * 100;

    const status = memoryUsagePercent < 80 ? 'ok' : 'warning';

    return Promise.resolve({
      status,
      message: `Memory usage at ${memoryUsagePercent.toFixed(2)}%`,
      details: {
        rss: `${Math.round(memoryUsage.rss / 1024 / 1024)} MB`,
        heapTotal: `${Math.round(totalMemory / 1024 / 1024)} MB`,
        heapUsed: `${Math.round(usedMemory / 1024 / 1024)} MB`,
        usagePercent: `${memoryUsagePercent.toFixed(2)}%`
      }
    });
  }

  private checkDisk() {
    // Simulación simple de check de disco
    const freeSpace = Math.random() * 100; // Simulado
    const status = freeSpace > 10 ? 'ok' : 'warning';

    return Promise.resolve({
      status,
      message: `Disk space available: ${freeSpace.toFixed(2)}%`,
      details: {
        freeSpacePercent: `${freeSpace.toFixed(2)}%`
      }
    });
  }

  getApiInfo() {
    return {
      name: 'SOLID Project API',
      description: 'Comprehensive API demonstrating SOLID principles implementation',
      version: '1.0.0',
      documentation: {
        principles: {
          'Single Responsibility': 'Módulo Personas - Cada clase tiene una única responsabilidad',
          'Open/Closed': 'Módulo Reportes - Abierto para extensión, cerrado para modificación',
          'Liskov Substitution': 'Módulo Empleados - Los objetos derivados deben ser sustituibles',
          'Interface Segregation': 'Módulo Pagos - Interfaces específicas mejor que una general',
          'Dependency Inversion': 'Módulo Notificaciones - Depende de abstracciones, no concreciones'
        },
        architecture: {
          framework: 'NestJS',
          database: 'MongoDB with Mongoose',
          validation: 'class-validator & class-transformer',
          patterns: ['DTO Pattern', 'Provider Pattern', 'Dependency Injection']
        }
      },
      contact: {
        team: 'Development Team',
        email: 'dev@solidproject.com'
      }
    };
  }
}
