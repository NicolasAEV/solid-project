
import { Injectable } from '@nestjs/common';
import { INotificacion } from '../interfaces/inotificacion.impl';

@Injectable()
export class SmsService implements INotificacion {
  canal = 'sms';

  async enviar(destinatario: string, mensaje: string): Promise<boolean> {
    try {
      const phoneRegex = /^\+?[\d\s-()]{10,}$/;
      if (!phoneRegex.test(destinatario)) {
        console.log(` Número de teléfono inválido: ${destinatario}`);
        return false;
      }

      if (mensaje.length > 160) {
        console.log(` Mensaje SMS muy largo (${mensaje.length} caracteres). Máximo 160.`);
        return false;
      }

      await new Promise(resolve => setTimeout(resolve, 150));
      
      const exito = Math.random() > 0.03;
      
      if (exito) {
        console.log(` SMS enviado exitosamente a ${destinatario}: ${mensaje.substring(0, 30)}...`);
        return true;
      } else {
        console.log(` Error al enviar SMS a ${destinatario}`);
        return false;
      }
    } catch (error) {
      console.log(` Error inesperado al enviar SMS: ${error}`);
      return false;
    }
  }
}
