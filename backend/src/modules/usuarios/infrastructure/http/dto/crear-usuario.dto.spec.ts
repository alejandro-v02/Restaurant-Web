import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { RolUsuario } from '../../../domain/entities/usuario.entity';
import { CrearUsuarioDto } from './crear-usuario.dto';

describe('CrearUsuarioDto', () => {
  it('rejects a name containing only whitespace', async () => {
    const dto = plainToInstance(CrearUsuarioDto, {
      nombre: '   ',
      rol: RolUsuario.ADMIN,
      email: 'admin@example.com',
      password: 'password123',
    });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'nombre')).toBe(true);
  });

  it('trims a waiter PIN before storing it', async () => {
    const dto = plainToInstance(CrearUsuarioDto, {
      nombre: 'Mesero',
      rol: RolUsuario.MESERO,
      codigo: 'M1',
      pin: ' 1234 ',
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
    expect(dto.pin).toBe('1234');
  });
});
