import {
  IsBoolean,
  IsInt,
  IsString,
  Length,
  Min,
  ValidateIf,
} from 'class-validator';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class ActualizarCategoriaDto {
  @ValidateIf((_, value) => value !== undefined)
  @TrimString()
  @IsString()
  @Length(1, 100)
  nombre?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  orden?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  activo?: boolean;
}
