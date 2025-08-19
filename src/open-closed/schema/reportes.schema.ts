import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type ReporteDocument = Reporte & Document;

@Schema({
    timestamps: true
})
export class Reporte {
    @Prop({ required: true })
    nombre: string;

    @Prop({ required: true , enum: ['financiero', 'inventario', 'ventas'] })
    tipo: string;

    @Prop({ type: Object })
    contenido: Record<string, any>;
}

export const ReporteSchema = SchemaFactory.createForClass(Reporte);

