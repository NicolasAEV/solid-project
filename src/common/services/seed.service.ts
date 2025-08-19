import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Persona, PersonaDocument } from '../../single-responsability/schema/personas.schema';
import { Reporte, ReporteDocument } from '../../open-closed/schema/reportes.schema';
import { Empleado, EmpleadoDocument } from '../../liskov/schema/empleados.schema';
import { Pagos, PagosDocument } from '../../interface-integration/schema/pagos.schema';
import { Notificacion, NotificacionDocument } from '../../dependency-inversion/schema/notificacion.schema';
import {
  personasMock,
  reportesMock,
  empleadosMock,
  pagosMock,
  notificacionesMock
} from '../mocks';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(Persona.name) private readonly personaModel: Model<PersonaDocument>,
    @InjectModel(Reporte.name) private readonly reporteModel: Model<ReporteDocument>,
    @InjectModel(Empleado.name) private readonly empleadoModel: Model<EmpleadoDocument>,
    @InjectModel(Pagos.name) private readonly pagosModel: Model<PagosDocument>,
    @InjectModel(Notificacion.name) private readonly notificacionModel: Model<NotificacionDocument>,
  ) {}

  async seedAll() {
    this.logger.log('🌱 Iniciando proceso de seeding...');
    
    const results = {
      personas: 0,
      reportes: 0,
      empleados: 0,
      pagos: 0,
      notificaciones: 0
    };

    try {
      await this.clearCollection(this.personaModel, 'Personas');
      results.personas = await this.seedPersonas();

      await this.clearCollection(this.reporteModel, 'Reportes');
      results.reportes = await this.seedReportes();

      await this.clearCollection(this.empleadoModel, 'Empleados');
      results.empleados = await this.seedEmpleados();

      await this.clearCollection(this.pagosModel, 'Pagos');
      results.pagos = await this.seedPagos();

      await this.clearCollection(this.notificacionModel, 'Notificaciones');
      results.notificaciones = await this.seedNotificaciones();

      this.logger.log(' Seeding completado exitosamente');
      return {
        success: true,
        message: 'Todas las colecciones han sido pobladas con datos de prueba',
        results
      };

    } catch (error) {
      this.logger.error(' Error durante el seeding:', error);
      return {
        success: false,
        message: `Error durante el seeding: ${error instanceof Error ? error.message : 'Error desconocido'}`,
        results
      };
    }
  }

  private async clearCollection(model: Model<any>, name: string) {
    const count = await model.countDocuments();
    if (count > 0) {
      await model.deleteMany({});
      this.logger.log(`Limpiada colección ${name} (${count} documentos eliminados)`);
    }
  }

  private async seedPersonas(): Promise<number> {
    const personas = await this.personaModel.insertMany(personasMock);
    this.logger.log(`Creadas ${personas.length} personas`);
    return personas.length;
  }

  private async seedReportes(): Promise<number> {
    const reportes = await this.reporteModel.insertMany(reportesMock);
    this.logger.log(`Creados ${reportes.length} reportes`);
    return reportes.length;
  }

  private async seedEmpleados(): Promise<number> {
    const empleados = await this.empleadoModel.insertMany(empleadosMock);
    this.logger.log(`Creados ${empleados.length} empleados`);
    return empleados.length;
  }

  private async seedPagos(): Promise<number> {
    const pagos = await this.pagosModel.insertMany(pagosMock);
    this.logger.log(`Creados ${pagos.length} pagos`);
    return pagos.length;
  }

  private async seedNotificaciones(): Promise<number> {
    const notificaciones = await this.notificacionModel.insertMany(notificacionesMock);
    this.logger.log(`Creadas ${notificaciones.length} notificaciones`);
    return notificaciones.length;
  }

  async getStatus() {
    const counts = {
      personas: await this.personaModel.countDocuments(),
      reportes: await this.reporteModel.countDocuments(),
      empleados: await this.empleadoModel.countDocuments(),
      pagos: await this.pagosModel.countDocuments(),
      notificaciones: await this.notificacionModel.countDocuments(),
    };

    return {
      message: 'Estado actual de las colecciones',
      counts,
      total: Object.values(counts).reduce((sum, count) => sum + count, 0)
    };
  }
}
