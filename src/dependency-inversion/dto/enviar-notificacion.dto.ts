import { IsString, IsNotEmpty, IsEnum } from 'class-validator';

export enum CanalNotificacion {
  EMAIL = 'email',
  SMS = 'sms',
  PUSH = 'push'
}

export class EnviarNotificacionDto {
  @IsEnum(CanalNotificacion)
  canal: CanalNotificacion;

  @IsString()
  @IsNotEmpty()
  destinatario: string;

  @IsString()
  @IsNotEmpty()
  mensaje: string;
}
