import { Module } from '@nestjs/common';
import { PagosService } from './pagos.service';
import { PagosController } from './pagos.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { PagosSchema } from '../schema/pagos.schema';
import { PagoOfflineService } from './pago-offline.service';
import { PagoOnlineService } from './pago-online.service';

@Module({
  controllers: [PagosController],
  providers: [PagosService, PagoOnlineService, PagoOfflineService],
  imports: [
    MongooseModule.forFeature([
      { name: 'Pagos', schema: PagosSchema },
    ]),
  ],
})
export class PagosModule {}
