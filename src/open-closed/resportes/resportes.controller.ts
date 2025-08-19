import { Body, Controller, Get, Post } from '@nestjs/common';
import { ResportesService } from './resportes.service';
import { CrearReporteDto } from '../dto/crear-reporte.dto';

@Controller('resportes')
export class ResportesController {
  constructor(private readonly resportesService: ResportesService) {}
  @Post()
  async generar(@Body() crearReporteDto: CrearReporteDto) {
    const { tipo, nombre, datos } = crearReporteDto;
    const result = await this.resportesService.generarReporte(tipo, nombre, datos);
    return result;
  }

  @Get()
  async todos() {
    const result = await this.resportesService.obtenerTodos();
    return result;
  }
}
