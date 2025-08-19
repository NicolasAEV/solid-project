import { IsString, IsNotEmpty, IsNumber, IsOptional, IsArray, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';

// Enum para los roles válidos según el schema
export enum RolEmpleado {
  TRABAJADOR = 'Trabajador',
  PRACTICANTE = 'Practicante',
  GERENTE = 'Gerente'
}

export class CrearEmpleadoDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsEnum(RolEmpleado, {
    message: 'El rol debe ser uno de: Trabajador, Practicante, Gerente'
  })
  @IsNotEmpty()
  rol: RolEmpleado;

  @IsNumber()
  @Type(() => Number)
  sueldo: number;

  @IsOptional()
  @IsArray()
  Subordinados?: CrearEmpleadoDto[];
}
