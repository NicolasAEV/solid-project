import { Body, Controller, Get, Post } from '@nestjs/common';
import { NotificacionesService } from './notificaciones.service';
import { EnviarNotificacionDto } from '../dto/enviar-notificacion.dto';

@Controller('notificaciones')
export class NotificacionesController {
  constructor(private readonly notificacionesService: NotificacionesService) {}
  @Post()
  async enviar(@Body() enviarNotificacionDto: EnviarNotificacionDto) {
    const { destinatario, mensaje, canal } = enviarNotificacionDto;
    return this.notificacionesService.enviar(destinatario, mensaje, canal);
  }

  @Get()
  async listar() {
    return this.notificacionesService.listar();
  }
}
