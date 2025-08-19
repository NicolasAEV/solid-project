import { INotificacion } from '../interfaces/inotificacion.impl';
import { EmailService } from '../notificaciones/email.service';
import { SmsService } from '../notificaciones/sms.service';
import { PushService } from '../notificaciones/push.service';

// Token para inyección de dependencias
export const NOTIFICACION_PROVIDERS_TOKEN = 'NOTIFICACION_PROVIDERS';

// Provider que crea el array de servicios de notificación
export const notificacionProviders = {
  provide: NOTIFICACION_PROVIDERS_TOKEN,
  useFactory: (
    emailService: EmailService,
    smsService: SmsService,
    pushService: PushService
  ): INotificacion[] => [
    emailService,
    smsService,
    pushService,
  ],
  inject: [EmailService, SmsService, PushService],
};
