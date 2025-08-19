import { Injectable } from '@nestjs/common';
import { IPagoOffline } from '../interface/ipago-offline';


@Injectable()
export class PagoOfflineService implements IPagoOffline {
  procesarPagoOffline(monto: number, metodo: string): string {
    return `Pago offline de $${monto} con método ${metodo} procesado`;
  }
}
