import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PagoOnlineService } from './pago-online.service';
import { PagoOfflineService } from './pago-offline.service';
import { Pagos, PagosDocument } from '../schema/pagos.schema';
import type { RespuestaProcesarPago, EstadisticasPagos } from '../interfaces';

@Injectable()
export class PagosService {
    constructor(
        @InjectModel(Pagos.name) private readonly pagosModel: Model<PagosDocument>,
        private readonly pagoOnlineService: PagoOnlineService,
        private readonly pagoOfflineService: PagoOfflineService,
    ) {}

    async procesarPago(tipo: 'online' | 'offline', monto: number, info: string): Promise<RespuestaProcesarPago> {
        const nuevoPago = new this.pagosModel({
            tipo,
            monto,
            info,
            estado: 'pendiente',
            fecha: new Date()
        });

        try {
            const pagoGuardado = await nuevoPago.save();
            
            let resultado: string;
            let metodo: string;

            if (tipo === 'online') {
                resultado = this.procesarPagoOnline(monto, info);
                metodo = 'tarjeta_credito';
            } else {
                resultado = this.procesarPagoOffline(monto, info);
                metodo = 'efectivo';
            }

            const estadoFinal = resultado.includes('exitoso') ? 'procesado' : 'fallido';
            
            const pagoActualizado = await this.pagosModel.findByIdAndUpdate(
                pagoGuardado._id,
                { 
                    estado: estadoFinal,
                    metodo: metodo
                },
                { new: true }
            );

            if (!pagoActualizado) {
                throw new Error('No se pudo actualizar el pago');
            }

            return {
                id: String(pagoActualizado._id),
                resultado,
                estado: estadoFinal,
                pago: pagoActualizado
            };

        } catch (error) {
            await this.pagosModel.findByIdAndUpdate(
                nuevoPago._id,
                { estado: 'fallido' }
            );
            
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new Error(`Error procesando pago: ${errorMessage}`);
        }
    }

    private procesarPagoOnline(monto: number, tarjeta: string): string {
        return this.pagoOnlineService.procesarPagoOnline(monto, tarjeta);
    }

    private procesarPagoOffline(monto: number, metodo: string): string {
        return this.pagoOfflineService.procesarPagoOffline(monto, metodo);
    }

    async obtenerTodosPagos(): Promise<Pagos[]> {
        return this.pagosModel.find().sort({ fecha: -1 }).exec();
    }

    async obtenerPagoPorId(id: string): Promise<Pagos | null> {
        return this.pagosModel.findById(id).exec();
    }

    async obtenerPagosPorTipo(tipo: 'online' | 'offline'): Promise<Pagos[]> {
        return this.pagosModel.find({ tipo }).sort({ fecha: -1 }).exec();
    }

    async obtenerPagosPorEstado(estado: 'pendiente' | 'procesado' | 'fallido'): Promise<Pagos[]> {
        return this.pagosModel.find({ estado }).sort({ fecha: -1 }).exec();
    }

    async obtenerEstadisticasPagos(): Promise<EstadisticasPagos> {
        const stats = await this.pagosModel.aggregate([
            {
                $group: {
                    _id: '$estado',
                    count: { $sum: 1 },
                    totalMonto: { $sum: '$monto' }
                }
            }
        ]);

        const porTipo = await this.pagosModel.aggregate([
            {
                $group: {
                    _id: '$tipo',
                    count: { $sum: 1 },
                    totalMonto: { $sum: '$monto' }
                }
            }
        ]);

        return {
            porEstado: stats,
            porTipo: porTipo,
            resumen: {
                totalPagos: await this.pagosModel.countDocuments(),
                montoTotal: await this.pagosModel.aggregate([
                    { $group: { _id: null, total: { $sum: '$monto' } } }
                ])
            }
        };
    }
}
