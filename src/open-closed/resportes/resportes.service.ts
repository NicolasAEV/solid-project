import { Injectable, Inject } from '@nestjs/common';
import { IReport } from '../interface/report.interface';
import { Reporte, ReporteDocument } from '../schema/reportes.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { REPORTES_TOKEN } from '../providers/reportes.providers';

@Injectable()
export class ResportesService {
  // this service is OPEN / CLOSE of solid
  // because it allows adding new report types without modifying the existing code

  private readonly reportesMap: Map<string, IReport> = new Map();

  constructor(
    @InjectModel(Reporte.name) private readonly reporteModel: Model<ReporteDocument>,
    @Inject(REPORTES_TOKEN) private readonly reportes: IReport[]) {
    reportes.forEach((reporte) => this.reportesMap.set(reporte.tipo, reporte));
  }

  async generarReporte(tipo: string, nombre: string, datos: Record<string, any>): Promise<Reporte> {
    try {
      const reporte = this.reportesMap.get(tipo);
      if (!reporte) throw new Error(`Tipo de reporte no soportado: ${tipo}`);

    const contenido = reporte.generar(datos);
    const nuevoReporte = new this.reporteModel({ nombre, tipo, contenido });
    return nuevoReporte.save();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      throw new Error('Error generating report: ' + errorMessage);
    }
  }

  async obtenerTodos(): Promise<Reporte[] | null> {
    return this.reporteModel.find().exec();
  }

  async obtenerPorId(id: string): Promise<Reporte |null> {
    return this.reporteModel.findById(id).exec();
  }
}
