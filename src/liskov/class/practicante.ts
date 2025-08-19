import { EmpleadoBase } from "./empleado-base";

export class Practicante extends EmpleadoBase {
  calcularBono(): number {
    return this.sueldo * 0.05;
  }
}
