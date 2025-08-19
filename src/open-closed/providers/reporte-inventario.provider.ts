import { IReport } from '../interface/report.interface';

export class ReporteInventario implements IReport {
  tipo = 'inventario';

  generar(datos: Record<string, any>): string {
    return `Reporte de Inventario - Productos: ${datos.productos || 0}, Stock Total: ${datos.stockTotal || 0}`;
  }
}
