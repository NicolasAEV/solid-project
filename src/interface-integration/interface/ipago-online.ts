export interface IPagoOnline {
  procesarPagoOnline(monto: number, tarjeta: string): string;
}
