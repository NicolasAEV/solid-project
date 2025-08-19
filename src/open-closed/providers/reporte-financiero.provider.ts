import { IReport } from '../interface/report.interface';

export class ReporteFinanciero implements IReport {
  tipo = 'financiero';

  generar(datos: Record<string, any>): string {
    return `Reporte Financiero - Ingresos: ${datos.ingresos || 0}, Gastos: ${datos.gastos || 0}`;
  }
}
