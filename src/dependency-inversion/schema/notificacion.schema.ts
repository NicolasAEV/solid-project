import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NotificacionDocument = Notificacion & Document;

@Schema({ timestamps: true })
export class Notificacion {
  @Prop({ required: true })
  destinatario: string;

  @Prop({ required: true })
  mensaje: string;

  @Prop({ required: true, enum: ['email', 'sms', 'push'] })
  canal: string;

  @Prop({ default: 'pendiente', enum: ['pendiente', 'enviado', 'fallido'] })
  estado: string;
}

export const NotificacionSchema = SchemaFactory.createForClass(Notificacion);
