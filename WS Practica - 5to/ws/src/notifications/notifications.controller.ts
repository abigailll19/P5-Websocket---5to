import { Body, Controller, Post } from '@nestjs/common';
import { NotificationsService, Notification } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  // Endpoint para enviar notificación a un usuario específico
  @Post('send-to-user')
  sendToUser(
    @Body() body: { userId: string; notification: Notification },
  ) {
    this.notificationsService.sendToUser(body.userId, body.notification);
    return {
      success: true,
      message: `Notificación enviada al usuario ${body.userId}`,
    };
  }

  // Endpoint para enviar notificación a un rol
  @Post('send-to-role')
  sendToRole(
    @Body() body: { role: string; notification: Notification },
  ) {
    this.notificationsService.sendToRole(body.role, body.notification);
    return {
      success: true,
      message: `Notificación enviada al rol ${body.role}`,
    };
  }

  // Endpoint para enviar notificación global
  @Post('send-global')
  sendGlobal(@Body() body: { notification: Notification }) {
    this.notificationsService.sendGlobal(body.notification);
    return {
      success: true,
      message: 'Notificación global enviada',
    };
  }

  // Endpoint específico para notificar nueva reseña
  @Post('new-review')
  notifyNewReview(
    @Body()
    reviewData: {
      autor: string;
      destino: string;
      calificacion: number;
      mensaje: string;
    },
  ) {
    this.notificationsService.notifyNewReview(reviewData);
    return {
      success: true,
      message: 'Notificación de nueva reseña enviada',
    };
  }

  // Endpoint para actualización de servicio
  @Post('service-update')
  notifyServiceUpdate(
    @Body()
    serviceData: {
      servicioId: string;
      tipo: string;
      descripcion: string;
    },
  ) {
    this.notificationsService.notifyServiceUpdate(serviceData);
    return {
      success: true,
      message: 'Notificación de actualización de servicio enviada',
    };
  }

  // Endpoint para alerta de precio
  @Post('price-alert')
  notifyPriceAlert(
    @Body()
    priceData: {
      servicioNombre: string;
      precioAnterior: number;
      precioNuevo: number;
    },
  ) {
    this.notificationsService.notifyPriceAlert(priceData);
    return {
      success: true,
      message: 'Alerta de precio enviada',
    };
  }

  // Endpoint para mensaje del sistema
  @Post('system-message')
  notifySystemMessage(
    @Body() body: { message: string; targetRole?: string },
  ) {
    this.notificationsService.notifySystemMessage(
      body.message,
      body.targetRole,
    );
    return {
      success: true,
      message: 'Mensaje del sistema enviado',
    };
  }

  // Endpoint para recomendación personalizada
  @Post('recommendation')
  notifyRecommendation(
    @Body() body: { userId: string; recommendation: any },
  ) {
    this.notificationsService.notifyRecommendation(
      body.userId,
      body.recommendation,
    );
    return {
      success: true,
      message: `Recomendación enviada al usuario ${body.userId}`,
    };
  }
}
