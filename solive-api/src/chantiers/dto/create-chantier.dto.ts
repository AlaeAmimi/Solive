import { IsDateString, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { StatutChantier } from '../../common';

export class CreateChantierDto {
  @IsString()
  @IsNotEmpty()
  nom!: string;

  @IsString()
  @IsNotEmpty()
  ville!: string;

  @IsDateString()
  dateDebut!: string;

  @IsDateString()
  dateFinPrevue!: string;

  @IsOptional()
  @IsEnum(StatutChantier)
  statut?: StatutChantier;

  @IsOptional()
  @IsString()
  chefId?: string;
}