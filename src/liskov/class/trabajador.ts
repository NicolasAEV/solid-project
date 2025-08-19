import { EmpleadoBase } from "./empleado-base";

export class Trabajador extends EmpleadoBase {
  calcularBono(): number {
    return this.sueldo * 0.25;
  }
}
