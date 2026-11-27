import { IsInt, IsOptional, IsString, Length, Min } from 'class-validator';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class CrearCategoriaDto {
  @TrimString()
  @IsString()
  @Length(1, 100)
  nombre!: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  orden?: number;
}
