export const notificacionesMock = [
  {
    destinatario: 'usuario1@example.com',
    mensaje: 'Bienvenido a nuestra plataforma',
    canal: 'email',
    estado: 'enviado'
  },
  {
    destinatario: '+1234567890',
    mensaje: 'Su código de verificación es: 123456',
    canal: 'sms',
    estado: 'enviado'
  },
  {
    destinatario: 'device_token_abc123',
    mensaje: 'Tiene una nueva notificación',
    canal: 'push',
    estado: 'enviado'
  },
  {
    destinatario: 'admin@example.com',
    mensaje: 'Reporte mensual disponible',
    canal: 'email',
    estado: 'enviado'
  },
  {
    destinatario: '+0987654321',
    mensaje: 'Su pedido ha sido confirmado',
    canal: 'sms',
    estado: 'fallido'
  }
];
