import { IReport } from '../interface/report.interface';
import { ReporteVentas } from './reporte-ventas.provider';
import { ReporteInventario } from './reporte-inventario.provider';
import { ReporteFinanciero } from './reporte-financiero.provider';

// Token para inyección de dependencias
export const REPORTES_TOKEN = 'REPORTES_ARRAY';

// Provider que crea el array de reportes
export const reportesProvider = {
  provide: REPORTES_TOKEN,
  useFactory: (): IReport[] => [
    new ReporteVentas(),
    new ReporteInventario(),
    new ReporteFinanciero(),
  ],
};
