export interface IPagoOffline {
  procesarPagoOffline(monto: number, metodo: string): string;
}
