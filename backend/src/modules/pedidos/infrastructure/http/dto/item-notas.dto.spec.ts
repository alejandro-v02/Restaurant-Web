import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { AgregarItemDto } from './agregar-item.dto';
import { ActualizarItemDto } from './actualizar-item.dto';

describe('Pedido item note DTOs', () => {
  it('trims notes when adding an item', async () => {
    const dto = plainToInstance(AgregarItemDto, {
      productoId: '833d1b33-74a1-4efb-9656-6b890823b3b0',
      cantidad: 1,
      notas: '  sin cebolla  ',
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
    expect(dto.notas).toBe('sin cebolla');
  });

  it('trims notes when updating an item', async () => {
    const dto = plainToInstance(ActualizarItemDto, {
      notas: '  extra salsa  ',
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
    expect(dto.notas).toBe('extra salsa');
  });

  it('rejects null quantities in item updates', async () => {
    const dto = plainToInstance(ActualizarItemDto, { cantidad: null });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'cantidad')).toBe(true);
  });
});
