import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Empleado, EmpleadoDocument } from '../schema/empleados.schema';
import { Model } from 'mongoose';
import { Gerente } from '../class/gerente';
import { Trabajador } from '../class/trabajador';
import { Practicante } from '../class/practicante';
import { CrearEmpleadoDto } from '../dto/crear-empleado.dto';

@Injectable()
export class EmpleadosService {
  constructor(
    @InjectModel(Empleado.name)
    private readonly empleadoModel: Model<EmpleadoDocument>,
  ) {}

  private crearInstancia(
    empleado: EmpleadoDocument,
  ): Gerente | Trabajador | Practicante {
    switch (empleado.rol) {
      case 'Gerente':
        return new Gerente(empleado.nombre , empleado.sueldo);
      case 'Trabajador':
        return new Trabajador(empleado.nombre , empleado.sueldo);
      case 'Practicante':
        return new Practicante(empleado.nombre , empleado.sueldo);
      default:
        throw new Error('Rol de empleado no reconocido');
    }
  }
    async crearEmpleado(nombre: string, rol: string, sueldo: number, Subordinados: CrearEmpleadoDto[] = []) {
    const empleado = new this.empleadoModel({ nombre, rol, sueldo, Subordinados });
    await empleado.save();

    const instancia = this.crearInstancia(empleado);
    return {
      nombre,
      rol,
      sueldo,
      bono: instancia.calcularBono(),
    };
  }

  async listarEmpleados() {
    const empleados = await this.empleadoModel.find().exec();
    return empleados.map(emp => {
      const instancia = this.crearInstancia(emp);
      return {
        nombre: emp.nombre,
        rol: emp.rol,
        sueldo: emp.sueldo,
        bono: instancia.calcularBono(),
        subordinados: emp.Subordinados?.map(sub => ({ nombre: sub.nombre, rol: sub.rol, sueldo: sub.sueldo })) || [],
      };
    });
  }
}
