import { IsString, IsNotEmpty, IsObject } from 'class-validator';

export class CrearReporteDto {
  @IsString()
  @IsNotEmpty()
  tipo: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsObject()
  datos: Record<string, any>;
}
