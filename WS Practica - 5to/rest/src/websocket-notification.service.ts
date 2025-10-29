import { Injectable } from '@nestjs/common';
import axios from 'axios';

/**
 * Servicio para integrar notificaciones WebSocket desde la API REST
 *
 * Uso: Inyecta este servicio en cualquier módulo para enviar notificaciones
 * en tiempo real cuando ocurran eventos importantes.
 */
@Injectable()
export class WebSocketNotificationService {
  private readonly wsBaseUrl =
    process.env.WS_URL || 'http://localhost:3001/api';

  /**
   * Notificar cuando se crea una nueva reseña
   */
  async notifyNewReview(reviewData: {
    autor: string;
    destino: string;
    calificacion: number;
    mensaje: string;
  }): Promise<void> {
    try {
      await axios.post(
        `${this.wsBaseUrl}/notifications/new-review`,
        reviewData,
      );
      console.log('✅ Notificación de nueva reseña enviada');
    } catch (error) {
      console.error(
        '❌ Error al enviar notificación de reseña:',
        error.message,
      );
    }
  }

  /**
   * Notificar cuando se actualiza un servicio
   */
  async notifyServiceUpdate(serviceData: {
    servicioId: string;
    tipo: string;
    descripcion: string;
  }): Promise<void> {
    try {
      await axios.post(
        `${this.wsBaseUrl}/notifications/service-update`,
        serviceData,
      );
      console.log('✅ Notificación de actualización de servicio enviada');
    } catch (error) {
      console.error(
        '❌ Error al enviar notificación de servicio:',
        error.message,
      );
    }
  }

  /**
   * Notificar cuando cambia el precio de un servicio
   */
  async notifyPriceChange(priceData: {
    servicioNombre: string;
    precioAnterior: number;
    precioNuevo: number;
  }): Promise<void> {
    try {
      await axios.post(
        `${this.wsBaseUrl}/notifications/price-alert`,
        priceData,
      );
      console.log('✅ Alerta de precio enviada');
    } catch (error) {
      console.error('❌ Error al enviar alerta de precio:', error.message);
    }
  }

  /**
   * Enviar mensaje del sistema
   */
  async sendSystemMessage(message: string, targetRole?: string): Promise<void> {
    try {
      await axios.post(`${this.wsBaseUrl}/notifications/system-message`, {
        message,
        targetRole,
      });
      console.log('✅ Mensaje del sistema enviado');
    } catch (error) {
      console.error('❌ Error al enviar mensaje del sistema:', error.message);
    }
  }

  /**
   * Enviar recomendación personalizada a un usuario
   */
  async sendRecommendation(userId: string, recommendation: any): Promise<void> {
    try {
      await axios.post(`${this.wsBaseUrl}/notifications/recommendation`, {
        userId,
        recommendation,
      });
      console.log('✅ Recomendación enviada');
    } catch (error) {
      console.error('❌ Error al enviar recomendación:', error.message);
    }
  }

  /**
   * Enviar notificación a un usuario específico
   */
  async sendToUser(
    userId: string,
    notification: {
      type: string;
      title: string;
      message: string;
      data?: any;
    },
  ): Promise<void> {
    try {
      await axios.post(`${this.wsBaseUrl}/notifications/send-to-user`, {
        userId,
        notification,
      });
      console.log('✅ Notificación enviada al usuario');
    } catch (error) {
      console.error(
        '❌ Error al enviar notificación al usuario:',
        error.message,
      );
    }
  }

  /**
   * Enviar notificación a todos los usuarios de un rol
   */
  async sendToRole(
    role: string,
    notification: {
      type: string;
      title: string;
      message: string;
      data?: any;
    },
  ): Promise<void> {
    try {
      await axios.post(`${this.wsBaseUrl}/notifications/send-to-role`, {
        role,
        notification,
      });
      console.log('✅ Notificación enviada al rol');
    } catch (error) {
      console.error('❌ Error al enviar notificación al rol:', error.message);
    }
  }

  /**
   * Enviar notificación global
   */
  async sendGlobal(notification: {
    type: string;
    title: string;
    message: string;
    data?: any;
  }): Promise<void> {
    try {
      await axios.post(`${this.wsBaseUrl}/notifications/send-global`, {
        notification,
      });
      console.log('✅ Notificación global enviada');
    } catch (error) {
      console.error('❌ Error al enviar notificación global:', error.message);
    }
  }
}
