import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HealthController } from './controllers/health.controller';
import { SeedController } from './controllers/seed.controller';
import { HealthService } from './services/health.service';
import { SeedService } from './services/seed.service';

// Importar schemas
import { PersonaSchema } from '../single-responsability/schema/personas.schema';
import { ReporteSchema } from '../open-closed/schema/reportes.schema';
import { EmpleadoSchema } from '../liskov/schema/empleados.schema';
import { PagosSchema } from '../interface-integration/schema/pagos.schema';
import { NotificacionSchema } from '../dependency-inversion/schema/notificacion.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Persona', schema: PersonaSchema },
      { name: 'Reporte', schema: ReporteSchema },
      { name: 'Empleado', schema: EmpleadoSchema },
      { name: 'Pagos', schema: PagosSchema },
      { name: 'Notificacion', schema: NotificacionSchema },
    ]),
  ],
  controllers: [HealthController, SeedController],
  providers: [HealthService, SeedService],
})
export class CommonModule {}
