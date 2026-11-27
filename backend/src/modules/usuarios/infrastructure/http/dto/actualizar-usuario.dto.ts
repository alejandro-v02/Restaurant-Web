import { IsBoolean, IsString, Length, ValidateIf } from 'class-validator';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class ActualizarUsuarioDto {
  @ValidateIf((_, value) => value !== undefined)
  @TrimString()
  @IsString()
  @Length(1, 150)
  nombre?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  activo?: boolean;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Length(8, 100)
  password?: string;

  @ValidateIf((_, value) => value !== undefined)
  @TrimString()
  @IsString()
  @Length(4, 12)
  pin?: string;
}
