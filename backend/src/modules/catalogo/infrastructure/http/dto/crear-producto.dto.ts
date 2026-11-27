import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Min,
} from 'class-validator';
import { TipoImpuesto } from '../../../domain/entities/producto.entity';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class CrearProductoDto {
  @IsUUID()
  categoriaId!: string;

  @TrimString()
  @IsString()
  @Length(1, 150)
  nombre!: string;

  @IsOptional()
  @TrimString()
  @IsString()
  @Length(0, 500)
  descripcion?: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  precio!: number;

  @IsOptional()
  @IsEnum(TipoImpuesto)
  tipoImpuesto?: TipoImpuesto;

  @IsOptional()
  @IsBoolean()
  enviarACocina?: boolean;
}
