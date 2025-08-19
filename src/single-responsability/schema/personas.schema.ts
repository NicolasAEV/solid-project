import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type PersonaDocument = Persona & Document;

@Schema({
    timestamps: true
})
export class Persona {
    @Prop({ required: true })
    nombre: string;

    @Prop({ required: true })
    apellido: string;

    @Prop({ required: true })
    email: string;
}

export const PersonaSchema = SchemaFactory.createForClass(Persona);

