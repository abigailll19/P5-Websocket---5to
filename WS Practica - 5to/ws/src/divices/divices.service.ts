import { Injectable } from '@nestjs/common';

interface ConnectedClient {
  socketId: string;
  userId: string;
  userType?: string;
  connectedAt: Date;
}

@Injectable()
export class DivicesService {
  private readonly clients: Map<string, ConnectedClient> = new Map();

  registerClient(socketId: string, userId: string, userType?: string) {
    this.clients.set(socketId, {
      socketId,
      userId,
      userType,
      connectedAt: new Date(),
    });
    console.log(`📊 Clientes conectados: ${this.clients.size}`);
  }

  removeClient(socketId: string) {
    const client = this.clients.get(socketId);
    if (client) {
      console.log(`🗑️ Removiendo cliente: ${client.userId}`);
      this.clients.delete(socketId);
    }
    console.log(`📊 Clientes conectados: ${this.clients.size}`);
  }

  getClientByUserId(userId: string): ConnectedClient | undefined {
    return Array.from(this.clients.values()).find(
      (client) => client.userId === userId,
    );
  }

  getClientsByUserType(userType: string): ConnectedClient[] {
    return Array.from(this.clients.values()).filter(
      (client) => client.userType === userType,
    );
  }

  getAllClients(): ConnectedClient[] {
    return Array.from(this.clients.values());
  }

  isUserConnected(userId: string): boolean {
    return this.getClientByUserId(userId) !== undefined;
  }
}
