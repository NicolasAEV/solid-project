import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type PagosDocument = Pagos & Document;

@Schema({
    timestamps: true
})
export class Pagos {
   @Prop({ required: true })
  monto: number;

  @Prop({ required: true, enum: ['online', 'offline'] })
  tipo: string;

  @Prop({ required: true })
  info: string;

  @Prop()
  metodo: string;

  @Prop({ default: 'pendiente', enum: ['pendiente', 'procesado', 'fallido'] })
  estado: string;

  @Prop({ default: Date.now })
  fecha: Date;
}

export const PagosSchema = SchemaFactory.createForClass(Pagos);