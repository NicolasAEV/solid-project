import { Body, Controller, Post, Get, Param } from '@nestjs/common';
import { PagosService } from './pagos.service';
import { ProcesarPagoDto } from '../dto/procesar-pago.dto';

@Controller('pagos')
export class PagosController {
  constructor(private readonly pagosService: PagosService) {}
  
  @Post()
  async procesar(@Body() procesarPagoDto: ProcesarPagoDto) {
    const { tipo, monto, info } = procesarPagoDto;
    return this.pagosService.procesarPago(tipo, monto, info);
  }

  @Get()
  async obtenerTodos() {
    return this.pagosService.obtenerTodosPagos();
  }

  @Get('estadisticas')
  async obtenerEstadisticas() {
    return this.pagosService.obtenerEstadisticasPagos();
  }

  @Get('tipo/:tipo')
  async obtenerPorTipo(@Param('tipo') tipo: 'online' | 'offline') {
    return this.pagosService.obtenerPagosPorTipo(tipo);
  }

  @Get('estado/:estado')
  async obtenerPorEstado(@Param('estado') estado: 'pendiente' | 'procesado' | 'fallido') {
    return this.pagosService.obtenerPagosPorEstado(estado);
  }

  @Get(':id')
  async obtenerPorId(@Param('id') id: string) {
    return this.pagosService.obtenerPagoPorId(id);
  }
}
