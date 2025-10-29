import { Injectable } from '@nestjs/common';
import { DivicesGateway } from '../divices/divices.gateway';

export interface Notification {
  id?: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: any;
  timestamp?: Date;
  read?: boolean;
}

export enum NotificationType {
  NEW_REVIEW = 'new_review',
  SERVICE_UPDATE = 'service_update',
  BOOKING_CONFIRMATION = 'booking_confirmation',
  PRICE_ALERT = 'price_alert',
  ADMIN_ALERT = 'admin_alert',
  SYSTEM_MESSAGE = 'system_message',
  RECOMMENDATION = 'recommendation',
  WEATHER_ALERT = 'weather_alert',
}

@Injectable()
export class NotificationsService {
  constructor(private readonly devicesGateway: DivicesGateway) {}

  // Enviar notificación a un usuario específico
  sendToUser(userId: string, notification: Notification) {
    const enrichedNotification = this.enrichNotification(notification);
    this.devicesGateway.emitToUser(
      userId,
      'notification',
      enrichedNotification,
    );
    console.log(`📨 Notificación enviada al usuario ${userId}:`, notification.title);
  }

  // Enviar notificación a todos los usuarios de un tipo (turista, administrador, etc.)
  sendToRole(role: string, notification: Notification) {
    const enrichedNotification = this.enrichNotification(notification);
    this.devicesGateway.emitToRole(role, 'notification', enrichedNotification);
    console.log(`📢 Notificación enviada al rol ${role}:`, notification.title);
  }

  // Enviar notificación global a todos los usuarios conectados
  sendGlobal(notification: Notification) {
    const enrichedNotification = this.enrichNotification(notification);
    this.devicesGateway.emitGlobalEvent('notification', enrichedNotification);
    console.log(`🌍 Notificación global enviada:`, notification.title);
  }

  // Notificar nueva reseña
  notifyNewReview(reviewData: {
    autor: string;
    destino: string;
    calificacion: number;
    mensaje: string;
  }) {
    const notification: Notification = {
      type: NotificationType.NEW_REVIEW,
      title: 'Nueva reseña publicada',
      message: `${reviewData.autor} dejó una reseña de ${reviewData.calificacion} estrellas en ${reviewData.destino}`,
      data: reviewData,
    };

    // Enviar a todos los administradores
    this.sendToRole('administrador', notification);

    // También se podría enviar a propietarios del lugar/servicio
    this.sendToRole('propietario', notification);
  }

  // Notificar actualización de servicio
  notifyServiceUpdate(serviceData: {
    servicioId: string;
    tipo: string;
    descripcion: string;
  }) {
    const notification: Notification = {
      type: NotificationType.SERVICE_UPDATE,
      title: 'Servicio actualizado',
      message: `El servicio ${serviceData.tipo} ha sido actualizado`,
      data: serviceData,
    };

    // Enviar a todos los turistas
    this.sendToRole('turista', notification);
  }

  // Notificar alerta de precio
  notifyPriceAlert(priceData: {
    servicioNombre: string;
    precioAnterior: number;
    precioNuevo: number;
  }) {
    const notification: Notification = {
      type: NotificationType.PRICE_ALERT,
      title: 'Alerta de precio',
      message: `El precio de ${priceData.servicioNombre} cambió de $${priceData.precioAnterior} a $${priceData.precioNuevo}`,
      data: priceData,
    };

    this.sendToRole('turista', notification);
  }

  // Notificar mensaje del sistema
  notifySystemMessage(message: string, targetRole?: string) {
    const notification: Notification = {
      type: NotificationType.SYSTEM_MESSAGE,
      title: 'Mensaje del sistema',
      message,
    };

    if (targetRole) {
      this.sendToRole(targetRole, notification);
    } else {
      this.sendGlobal(notification);
    }
  }

  // Notificar recomendación personalizada
  notifyRecommendation(userId: string, recommendation: any) {
    const notification: Notification = {
      type: NotificationType.RECOMMENDATION,
      title: 'Nueva recomendación para ti',
      message: 'Tenemos nuevas sugerencias basadas en tus preferencias',
      data: recommendation,
    };

    this.sendToUser(userId, notification);
  }

  // Método privado para enriquecer notificaciones
  private enrichNotification(notification: Notification): Notification {
    return {
      ...notification,
      id: notification.id || this.generateId(),
      timestamp: notification.timestamp || new Date(),
      read: notification.read || false,
    };
  }

  // Generar ID único para notificación
  private generateId(): string {
    return `notif_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }
}
