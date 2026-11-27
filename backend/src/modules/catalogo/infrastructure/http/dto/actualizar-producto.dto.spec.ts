import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ActualizarProductoDto } from './actualizar-producto.dto';

describe('ActualizarProductoDto', () => {
  it('rejects null for non-nullable fields but allows clearing description', async () => {
    const invalidDto = plainToInstance(ActualizarProductoDto, { precio: null });
    const validDto = plainToInstance(ActualizarProductoDto, {
      descripcion: '   ',
    });

    const [invalidErrors, validErrors] = await Promise.all([
      validate(invalidDto),
      validate(validDto),
    ]);

    expect(invalidErrors.some((error) => error.property === 'precio')).toBe(
      true,
    );
    expect(validErrors).toHaveLength(0);
    expect(validDto.descripcion).toBe('');
  });
});
