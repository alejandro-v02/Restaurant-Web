import {
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Min,
} from 'class-validator';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class AgregarItemDto {
  @IsUUID()
  productoId!: string;

  @IsInt()
  @Min(1)
  cantidad!: number;

  @IsOptional()
  @TrimString()
  @IsString()
  @Length(0, 300)
  notas?: string;
}
