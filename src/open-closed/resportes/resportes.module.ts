import { Module } from '@nestjs/common';
import { ResportesService } from './resportes.service';
import { ResportesController } from './resportes.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ReporteSchema } from '../schema/reportes.schema';
import { reportesProvider } from '../providers/reportes.providers';

@Module({
  controllers: [ResportesController],
  providers: [ResportesService, reportesProvider],
  imports: [
    MongooseModule.forFeature([
      { name: 'Reporte', schema: ReporteSchema },
    ]),
  ],
})
export class ResportesModule {}
