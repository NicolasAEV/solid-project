import { Controller, Post, Get } from '@nestjs/common';
import { SeedService } from '../services/seed.service';

@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @Post()
  async seedDatabase() {
    return this.seedService.seedAll();
  }

  @Get('status')
  async getSeedStatus() {
    return this.seedService.getStatus();
  }

  @Get('info')
  getSeedInfo() {
    return {
      description: 'Endpoint para poblar la base de datos con datos de prueba',
      usage: {
        'POST /seed': 'Ejecuta el seeding completo de todas las colecciones',
        'GET /seed/status': 'Muestra el estado actual de los datos en las colecciones',
        'GET /seed/info': 'Muestra información sobre el sistema de seeding'
      },
      collections: {
        personas: '5 registros de ejemplo',
        reportes: '5 reportes de diferentes tipos',
        empleados: '5 empleados con diferentes roles y subordinados',
        pagos: '5 transacciones con diferentes estados y métodos',
        notificaciones: '5 notificaciones enviadas por diferentes canales'
      },
      warning: '⚠️ El seeding eliminará todos los datos existentes antes de insertar los nuevos datos de prueba'
    };
  }
}
