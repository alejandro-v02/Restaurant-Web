import { IsString, Length } from 'class-validator';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class LoginPinDto {
  @TrimString()
  @IsString()
  @Length(1, 30)
  codigo!: string;

  @TrimString()
  @IsString()
  @Length(4, 8)
  pin!: string;
}
