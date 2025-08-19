
import { Injectable } from '@nestjs/common';
import { INotificacion } from '../interfaces/inotificacion.impl';

@Injectable()
export class EmailService implements INotificacion {
  canal = 'email';

  async enviar(destinatario: string, mensaje: string): Promise<boolean> {
    try {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(destinatario)) {
        console.log(` Email inválido: ${destinatario}`);
        return false;
      }

      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Simular posible fallo aleatorio (5% de probabilidad)
      const exito = Math.random() > 0.05;
      
      if (exito) {
        console.log(` Email enviado exitosamente a ${destinatario}: ${mensaje}`);
        return true;
      } else {
        console.log(` Error al enviar email a ${destinatario}`);
        return false;
      }
    } catch (error) {
      console.log(` Error inesperado al enviar email: ${error}`);
      return false;
    }
  }
}
