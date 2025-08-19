import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type EmpleadoDocument = Empleado & Document;

@Schema({
    timestamps: true
})
export class Empleado {
    @Prop({ required: true })
    nombre: string;

    @Prop({ required: true , enum: ['Trabajador', 'Practicante', 'Gerente'] })
    rol: string;

    @Prop({ required: true })
    sueldo: number;

    @Prop()
    Subordinados: Empleado[];
}

export const EmpleadoSchema = SchemaFactory.createForClass(Empleado);