import { EstadisticasPorEstado } from './estadisticas-por-estado.interface';
import { EstadisticasPorTipo } from './estadisticas-por-tipo.interface';
import { ResumenEstadisticas } from './resumen-estadisticas.interface';

export interface EstadisticasPagos {
  porEstado: EstadisticasPorEstado[];
  porTipo: EstadisticasPorTipo[];
  resumen: ResumenEstadisticas;
}
