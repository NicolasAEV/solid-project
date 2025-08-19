import { Module } from '@nestjs/common';
import { EmpleadosService } from './empleados.service';
import { EmpleadosController } from './empleados.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { EmpleadoSchema } from '../schema/empleados.schema';

@Module({
  controllers: [EmpleadosController],
  providers: [EmpleadosService],
    imports: [
      MongooseModule.forFeature([
        { name: 'Empleado', schema: EmpleadoSchema },
      ]),
    ],
})
export class EmpleadosModule {}
