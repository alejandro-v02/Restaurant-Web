import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { LoginDto } from './login.dto';
import { LoginPinDto } from './login-pin.dto';

describe('Login DTOs', () => {
  it('accepts email whitespace that the auth service already trims', async () => {
    const dto = plainToInstance(LoginDto, {
      email: '  user@example.com  ',
      password: 'secret',
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
    expect(dto.email).toBe('user@example.com');
  });

  it('trims a waiter code before validating it', async () => {
    const dto = plainToInstance(LoginPinDto, {
      codigo: '  MESERO-1  ',
      pin: ' 1234 ',
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
    expect(dto.codigo).toBe('MESERO-1');
    expect(dto.pin).toBe('1234');
  });
});
