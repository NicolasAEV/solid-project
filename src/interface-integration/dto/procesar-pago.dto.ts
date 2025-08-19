import { IsString, IsNotEmpty, IsNumber, IsEnum, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export enum TipoPago {
  ONLINE = 'online',
  OFFLINE = 'offline'
}

export class ProcesarPagoDto {
  @IsEnum(TipoPago)
  tipo: TipoPago;

  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  monto: number;

  @IsString()
  @IsNotEmpty()
  info: string;
}
