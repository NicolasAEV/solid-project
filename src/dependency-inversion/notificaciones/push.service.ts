import { Injectable } from '@nestjs/common';
import { INotificacion } from '../interfaces/inotificacion.impl';

@Injectable()
export class PushService implements INotificacion {
  canal = 'push';

   async enviar(destinatario: string, mensaje: string): Promise<boolean> {
    try {
      if (!destinatario || destinatario.length < 10) {
        console.log(` Token de dispositivo inválido: ${destinatario}`);
        return false;
      }

      if (mensaje.length > 200) {
        console.log(` Mensaje push muy largo (${mensaje.length} caracteres). Máximo 200.`);
        return false;
      }

      await new Promise(resolve => setTimeout(resolve, 80));
      
      const dispositivoActivo = Math.random() > 0.1;
      
      if (!dispositivoActivo) {
        console.log(` Dispositivo inactivo o token expirado: ${destinatario.substring(0, 10)}...`);
        return false;
      }

      const exito = Math.random() > 0.05;
      
      if (exito) {
        console.log(` Push enviado exitosamente a dispositivo: ${destinatario.substring(0, 10)}...`);
        return true;
      } else {
        console.log(` Error al enviar push notification`);
        return false;
      }
    } catch (error) {
      console.log(` Error inesperado al enviar push: ${error}`);
      return false;
    }
  }
}
