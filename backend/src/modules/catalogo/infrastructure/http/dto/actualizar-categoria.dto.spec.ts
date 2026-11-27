import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ActualizarCategoriaDto } from './actualizar-categoria.dto';

describe('ActualizarCategoriaDto', () => {
  it('rejects null for non-nullable update fields', async () => {
    const dto = plainToInstance(ActualizarCategoriaDto, { orden: null });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'orden')).toBe(true);
  });
});
