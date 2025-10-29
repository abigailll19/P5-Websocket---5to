import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { DivicesService } from './divices.service';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class DivicesGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(private readonly divicesService: DivicesService) {}

  handleConnection(client: Socket) {
    console.log('🔌 Cliente conectado:', client.id);
    const userId = client.handshake.query.userId as string;
    const userType = client.handshake.query.userType as string;

    if (userId) {
      this.divicesService.registerClient(client.id, userId, userType);
      client.join(`user:${userId}`);

      if (userType) {
        client.join(`role:${userType}`);
      }

      console.log(`✅ Usuario ${userId} (${userType}) registrado y en sala`);
    }
  }

  handleDisconnect(client: Socket) {
    console.log('❌ Cliente desconectado:', client.id);
    this.divicesService.removeClient(client.id);
  }

  // Método para emitir eventos globales
  emitGlobalEvent(event: string, data: any) {
    this.server.emit(event, data);
  }

  // Método para emitir a un usuario específico
  emitToUser(userId: string, event: string, data: any) {
    this.server.to(`user:${userId}`).emit(event, data);
  }

  // Método para emitir a un rol específico (turistas, administradores, etc.)
  emitToRole(role: string, event: string, data: any) {
    this.server.to(`role:${role}`).emit(event, data);
  }

  // Suscripción a unirse a salas personalizadas
  @SubscribeMessage('join:room')
  handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { room: string },
  ) {
    client.join(data.room);
    console.log(`📍 Cliente ${client.id} se unió a la sala: ${data.room}`);
    return { success: true, room: data.room };
  }

  // Suscripción a salir de salas
  @SubscribeMessage('leave:room')
  handleLeaveRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { room: string },
  ) {
    client.leave(data.room);
    console.log(`📤 Cliente ${client.id} salió de la sala: ${data.room}`);
    return { success: true, room: data.room };
  }

  // Evento genérico para testing
  @SubscribeMessage('message')
  handleMessage(
    @MessageBody() data: any,
    @ConnectedSocket() client: Socket,
  ): any {
    console.log('💬 Mensaje recibido de', client.id, ':', data);
    return { message: 'Mensaje recibido', data };
  }
}
