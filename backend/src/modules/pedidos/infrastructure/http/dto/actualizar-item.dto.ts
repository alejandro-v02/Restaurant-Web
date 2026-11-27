import { IsInt, IsOptional, IsString, Length, Min } from 'class-validator';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class ActualizarItemDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  cantidad?: number;

  @IsOptional()
  @TrimString()
  @IsString()
  @Length(0, 300)
  notas?: string;
}
