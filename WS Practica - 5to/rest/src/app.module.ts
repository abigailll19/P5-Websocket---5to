import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './usuarios/entities/usuario.entity';
import { Turista } from './turista/entities/turista.entity';
import { Administrador } from './administrador/entities/administrador.entity';
import { Propietario } from './propietario/entities/propietario.entity';
import { GuiaCultural } from './guia-cultural/entities/guia-cultural.entity';
import { Resena } from './resena/entities/resena.entity';
import { Servicio } from './servicio/entities/servicio.entity';
import { MedioTransporte } from './medio-transporte/entities/medio-transporte.entity';
import { LugaresTuristico } from './lugares-turisticos/entities/lugares-turistico.entity';
import { Hotel } from './hotel/entities/hotel.entity';
import { Restaurante } from './restaurante/entities/restaurante.entity';
import { Atraccion } from './atraccion/entities/atraccion.entity';
import { WebSocketNotificationService } from './websocket-notification.service';
import { PropietarioModule } from './propietario/propietario.module';
import { TuristaModule } from './turista/turista.module';
import { AdministradorModule } from './administrador/administrador.module';
import { GuiaCulturalModule } from './guia-cultural/guia-cultural.module';
import { ResenaModule } from './resena/resena.module';
import { ServicioModule } from './servicio/servicio.module';
import { MedioTransporteModule } from './medio-transporte/medio-transporte.module';
import { LugaresTuristicosModule } from './lugares-turisticos/lugares-turisticos.module';
import { HotelModule } from './hotel/hotel.module';
import { RestauranteModule } from './restaurante/restaurante.module';
import { AtraccionModule } from './atraccion/atraccion.module';
import { UsuariosModule } from './usuarios/usuarios.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db/my-database.sqlite',
      entities: [
        Usuario,
        Turista,
        Administrador,
        Propietario,
        GuiaCultural,
        Resena,
        Servicio,
        MedioTransporte,
        LugaresTuristico,
        Hotel,
        Restaurante,
        Atraccion,
      ],
      synchronize: true,
    }),
    UsuariosModule,
    PropietarioModule,
    TuristaModule,
    AdministradorModule,
    GuiaCulturalModule,
    ResenaModule,
    ServicioModule,
    MedioTransporteModule,
    LugaresTuristicosModule,
    HotelModule,
    RestauranteModule,
    AtraccionModule,
  ],
  providers: [WebSocketNotificationService],
  exports: [WebSocketNotificationService],
})
export class AppModule {}
