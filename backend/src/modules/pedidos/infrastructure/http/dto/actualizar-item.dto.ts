import {
  IsInt,
  IsOptional,
  IsString,
  Length,
  Min,
  ValidateIf,
} from 'class-validator';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class ActualizarItemDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(1)
  cantidad?: number;

  @IsOptional()
  @TrimString()
  @IsString()
  @Length(0, 300)
  notas?: string;
}
