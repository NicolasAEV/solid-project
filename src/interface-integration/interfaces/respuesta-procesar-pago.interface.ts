export interface RespuestaProcesarPago {
  id: string;
  resultado: string;
  estado: 'pendiente' | 'procesado' | 'fallido';
  pago: any;
}
