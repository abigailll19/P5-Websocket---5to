import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ServicioService } from './servicio.service';
import { CreateServicioDto } from './dto/create-servicio.dto';
import { UpdateServicioDto } from './dto/update-servicio.dto';
import { WebSocketNotificationService } from '../websocket-notification.service';

@Controller('servicio')
export class ServicioController {
  constructor(
    private readonly servicioService: ServicioService,
    private readonly wsNotificationService: WebSocketNotificationService,
  ) {}

  @Post()
  async create(@Body() createServicioDto: CreateServicioDto) {
    const servicio = await this.servicioService.create(createServicioDto);

    // 🔔 Notificar nuevo servicio
    await this.wsNotificationService.notifyServiceUpdate({
      servicioId: servicio.id,
      tipo: servicio.tipo_servicio,
      descripcion: servicio.descripcion,
    });

    return servicio;
  }

  @Get()
  findAll() {
    return this.servicioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.servicioService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateServicioDto: UpdateServicioDto,
  ) {
    const servicioAnterior = await this.servicioService.findOne(id);
    const servicioActualizado = await this.servicioService.update(
      id,
      updateServicioDto,
    );

    if (!servicioActualizado) {
      throw new Error('Error al actualizar el servicio');
    }

    // 🔔 Notificar actualización de servicio
    await this.wsNotificationService.notifyServiceUpdate({
      servicioId: id,
      tipo: servicioActualizado.tipo_servicio,
      descripcion: servicioActualizado.descripcion,
    });

    // 🔔 Si cambió el precio, enviar alerta
    if (
      updateServicioDto.precio &&
      updateServicioDto.precio !== servicioAnterior.precio
    ) {
      await this.wsNotificationService.notifyPriceChange({
        servicioNombre: servicioActualizado.tipo_servicio,
        precioAnterior: Number(servicioAnterior.precio),
        precioNuevo: Number(servicioActualizado.precio),
      });
    }

    return servicioActualizado;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.servicioService.remove(id);
  }
}
