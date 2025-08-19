import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { INotificacion } from '../interfaces/inotificacion.impl';
import {
  Notificacion,
  NotificacionDocument,
} from '../schema/notificacion.schema';
import { Model } from 'mongoose';
import { NOTIFICACION_PROVIDERS_TOKEN } from '../providers/notificacion.providers';

@Injectable()
export class NotificacionesService {
  private readonly notificacionesMap: Map<string, INotificacion> = new Map();

  constructor(
    @InjectModel(Notificacion.name)
    private readonly notificacionModel: Model<NotificacionDocument>,
    @Inject(NOTIFICACION_PROVIDERS_TOKEN) notificaciones: INotificacion[],
  ) {
    notificaciones.forEach((n) => this.notificacionesMap.set(n.canal, n));
  }
  async enviar(destinatario: string, mensaje: string, canal: string) {
    try {
      const proveedor = this.notificacionesMap.get(canal);
      if (!proveedor) throw new Error(`Canal no soportado: ${canal}`);

      const exito = await proveedor.enviar(destinatario, mensaje);

      const registro = new this.notificacionModel({
        destinatario,
        mensaje,
        canal,
        estado: exito ? 'enviado' : 'fallido',
      });

      return registro.save();
    } catch (error) {
      console.error('Error al enviar notificación:', error);
    }
  }

  async listar() {
    return this.notificacionModel.find().exec();
  }
}
