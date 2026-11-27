import { IsBoolean, IsOptional, IsString, Length } from 'class-validator';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class ActualizarUsuarioDto {
  @IsOptional()
  @TrimString()
  @IsString()
  @Length(1, 150)
  nombre?: string;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;

  @IsOptional()
  @IsString()
  @Length(8, 100)
  password?: string;

  @IsOptional()
  @IsString()
  @Length(4, 12)
  pin?: string;
}
