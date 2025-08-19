import { Body, Controller, Get, Post } from '@nestjs/common';
import { EmpleadosService } from './empleados.service';
import { CrearEmpleadoDto } from '../dto/crear-empleado.dto';

@Controller('empleados')
export class EmpleadosController {
  constructor(private readonly empleadosService: EmpleadosService) {}
  @Post()
  async crear(@Body() crearEmpleadoDto: CrearEmpleadoDto) {
    const { nombre, rol, sueldo, Subordinados } = crearEmpleadoDto;
    return this.empleadosService.crearEmpleado(
      nombre,
      rol,
      sueldo,
      Subordinados,
    );
  }

  @Get()
  async listar() {
    return this.empleadosService.listarEmpleados();
  }
}
