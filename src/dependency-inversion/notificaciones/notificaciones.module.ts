import { Module } from '@nestjs/common';
import { NotificacionesService } from './notificaciones.service';
import { NotificacionesController } from './notificaciones.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { NotificacionSchema } from '../schema/notificacion.schema';
import { EmailService } from './email.service';
import { SmsService } from './sms.service';
import { PushService } from './push.service';
import { notificacionProviders } from '../providers/notificacion.providers';

@Module({
  controllers: [NotificacionesController],
  providers: [
    NotificacionesService,
    EmailService,
    SmsService,
    PushService,
    notificacionProviders,
  ],
  imports: [
    MongooseModule.forFeature([
      { name: 'Notificacion', schema: NotificacionSchema },
    ]),
  ],
})
export class NotificacionesModule {}
