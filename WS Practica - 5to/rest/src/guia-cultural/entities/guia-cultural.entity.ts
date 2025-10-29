import { Entity, Column } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';

@Entity('guias_culturales')
export class GuiaCultural extends Usuario {
  @Column({ type: 'varchar', length: 200 })
  titulo!: string;

  @Column({ type: 'text' })
  descripcion!: string;

  frasesBasicas(): void {
    console.log(`${this.nombre} está mostrando frases básicas.`);
  }
}
