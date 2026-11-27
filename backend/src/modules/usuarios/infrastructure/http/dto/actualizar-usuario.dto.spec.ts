import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ActualizarUsuarioDto } from './actualizar-usuario.dto';

describe('ActualizarUsuarioDto', () => {
  it('rejects null for non-nullable update fields', async () => {
    const dto = plainToInstance(ActualizarUsuarioDto, { activo: null });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'activo')).toBe(true);
  });
});
