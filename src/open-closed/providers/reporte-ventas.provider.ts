import { IReport } from '../interface/report.interface';

export class ReporteVentas implements IReport {
  tipo = 'ventas';

  generar(datos: Record<string, any>): string {
    return `Reporte de Ventas - Periodo: ${datos.periodo || 'N/A'}, Total: ${datos.total || 0}`;
  }
}
