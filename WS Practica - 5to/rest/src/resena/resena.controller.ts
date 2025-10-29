import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ResenaService } from './resena.service';
import { CreateResenaDto } from './dto/create-resena.dto';
import { UpdateResenaDto } from './dto/update-resena.dto';
import { WebSocketNotificationService } from '../websocket-notification.service';

@Controller('resena')
export class ResenaController {
  constructor(
    private readonly resenaService: ResenaService,
    private readonly wsNotificationService: WebSocketNotificationService,
  ) {}

  @Post()
  async create(@Body() createResenaDto: CreateResenaDto) {
    const resena = await this.resenaService.create(createResenaDto);

    // 🔔 Notificar nueva reseña en tiempo real
    await this.wsNotificationService.notifyNewReview({
      autor: createResenaDto.autor,
      destino: createResenaDto.destino,
      calificacion: Number(createResenaDto.calificacion),
      mensaje: createResenaDto.mensaje,
    });

    return resena;
  }

  @Get()
  findAll() {
    return this.resenaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.resenaService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateResenaDto: UpdateResenaDto) {
    return this.resenaService.update(id, updateResenaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.resenaService.remove(id);
  }
}
