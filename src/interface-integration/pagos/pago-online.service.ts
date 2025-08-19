import { Injectable } from '@nestjs/common';
import { IPagoOnline } from '../interface/ipago-online';

@Injectable()
export class PagoOnlineService implements IPagoOnline {
  procesarPagoOnline(monto: number, tarjeta: string): string {
    return `Pago online de $${monto} con tarjeta ${tarjeta} procesado`;
  }
}
