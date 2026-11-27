import { IsEmail, IsString, MinLength } from 'class-validator';
import { TrimString } from '../../../../../shared/transformers/trim-string.decorator';

export class LoginDto {
  @TrimString()
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(1)
  password!: string;
}
