import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  OneToMany,
  TableInheritance,
} from 'typeorm';
import { Resena } from '../../resena/entities/resena.entity';

@Entity('usuarios')
@TableInheritance({ column: { type: 'varchar', name: 'tipo' } })
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  nombre!: string;

  @Column({ unique: true })
  correo!: string;

  @Column()
  contraseña!: string;

  @Column()
  tipo!: string;

  @Column({ default: 'es' })
  idiomaPreferido!: string;

  @OneToMany(() => Resena, (resena) => resena.usuario)
  resenas!: Resena[];

  iniciarSesion(): void {
    console.log(`${this.nombre} ha iniciado sesión.`);
  }

  cerrarSesion(): void {
    console.log(`${this.nombre} ha cerrado sesión.`);
  }

  cambiarIdioma(nuevoIdioma: string): void {
    this.idiomaPreferido = nuevoIdioma;
    console.log(`${this.nombre} cambió el idioma a ${this.idiomaPreferido}.`);
  }
}
