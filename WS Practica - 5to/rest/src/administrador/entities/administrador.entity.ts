import { Entity } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';

@Entity({ name: 'administradores' })
export class Administrador extends Usuario {
  // Métodos específicos del administrador
  gestionarUsuarios(): void {
    console.log(`${this.nombre} está gestionando usuarios.`);
  }

  eliminarContenido(): void {
    console.log(`${this.nombre} eliminó contenido.`);
  }
}
