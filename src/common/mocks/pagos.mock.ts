export const pagosMock = [
  {
    tipo: 'online',
    monto: 299.99,
    info: 'Compra en tienda online - Producto electrónico',
    metodo: 'tarjeta_credito',
    estado: 'procesado'
  },
  {
    tipo: 'offline',
    monto: 150.50,
    info: 'Pago en efectivo - Tienda física Centro',
    metodo: 'efectivo',
    estado: 'procesado'
  },
  {
    tipo: 'online',
    monto: 89.99,
    info: 'Suscripción mensual - Servicio Premium',
    metodo: 'tarjeta_credito',
    estado: 'procesado'
  },
  {
    tipo: 'online',
    monto: 45.00,
    info: 'Compra de libro digital',
    metodo: 'tarjeta_credito',
    estado: 'fallido'
  },
  {
    tipo: 'offline',
    monto: 75.25,
    info: 'Pago en efectivo - Restaurante',
    metodo: 'efectivo',
    estado: 'procesado'
  }
];
