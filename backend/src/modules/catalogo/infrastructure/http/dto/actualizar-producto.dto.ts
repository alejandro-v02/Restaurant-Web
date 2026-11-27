import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Min,
  ValidateIf,
} from 'class-validator';
import { TipoImpuesto } from '../../../domain/entities/producto.entity';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class ActualizarProductoDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsUUID()
  categoriaId?: string;

  @ValidateIf((_, value) => value !== undefined)
  @TrimString()
  @IsString()
  @Length(1, 150)
  nombre?: string;

  @IsOptional()
  @TrimString()
  @IsString()
  @Length(0, 500)
  descripcion?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  precio?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(TipoImpuesto)
  tipoImpuesto?: TipoImpuesto;

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  disponible?: boolean;

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  enviarACocina?: boolean;
}
