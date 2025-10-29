import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { ResenaService } from './resena.service';
import { ResenaController } from './resena.controller';
import { Resena } from './entities/resena.entity';
import { WebSocketNotificationService } from '../websocket-notification.service';

@Module({
  imports: [TypeOrmModule.forFeature([Resena])],
  controllers: [ResenaController],
  providers: [ResenaService, WebSocketNotificationService],
  exports: [TypeOrmModule],
})
export class ResenaModule {}
