export interface IReport {
    tipo: string;
    generar(contenido: Record<string, any>): string;
}