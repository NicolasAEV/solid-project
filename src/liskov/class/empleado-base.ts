export abstract class EmpleadoBase {
  constructor(
    protected nombre: string,
    protected sueldo: number,
  ) {}

  abstract calcularBono(): number;
}
