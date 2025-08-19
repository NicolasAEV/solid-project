import { EmpleadoBase } from "./empleado-base";

export class Gerente extends EmpleadoBase {
  calcularBono(): number {
    return this.sueldo * 0.5;
  }
}
