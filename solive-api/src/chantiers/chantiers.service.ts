import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Chantier, StatutChantier } from '../common';
import { CreateChantierDto } from './dto/create-chantier.dto';
import { UpdateChantierDto } from './dto/update-chantier.dto';

@Injectable()
export class ChantiersService {
  private chantiers: Chantier[] = [];

  create(dto: CreateChantierDto): Chantier {
    const chantier: Chantier = {
      ...dto,
      id: randomUUID(),
      statut: dto.statut ?? StatutChantier.PLANIFIE,
    };
    this.chantiers.push(chantier);
    return chantier;
  }

  findAll(): Chantier[] {
    return this.chantiers;
  }

  findOne(id: string): Chantier {
    const chantier = this.chantiers.find((c) => c.id === id);
    if (!chantier) throw new NotFoundException('Chantier introuvable');
    return chantier;
  }

  update(id: string, dto: UpdateChantierDto): Chantier {
    return Object.assign(this.findOne(id), dto);
  }

  remove(id: string): void {
    const chantier = this.findOne(id);
    this.chantiers = this.chantiers.filter((c) => c !== chantier);
  }
}