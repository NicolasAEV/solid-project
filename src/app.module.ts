import { Module } from '@nestjs/common';
import { PersonasModule } from './single-responsability/personas/personas.module';
import { ResportesModule } from './open-closed/resportes/resportes.module';
import { EmpleadosModule } from './liskov/empleados/empleados.module';
import { PagosModule } from './interface-integration/pagos/pagos.module';
import { NotificacionesModule } from './dependency-inversion/notificaciones/notificaciones.module';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './config/database.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    CommonModule,
    DatabaseModule,
    PersonasModule,
    ResportesModule,
    EmpleadosModule,
    PagosModule,
    NotificacionesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
