export interface INotificacion {
  enviar(destinatario: string, mensaje: string): Promise<boolean>;
  canal: string;
}
