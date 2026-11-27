import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CrearProductoDto } from './crear-producto.dto';

describe('CrearProductoDto', () => {
  it('trims product descriptions before validation', async () => {
    const dto = plainToInstance(CrearProductoDto, {
      categoriaId: '833d1b33-74a1-4efb-9656-6b890823b3b0',
      nombre: 'Producto',
      descripcion: '  detalle  ',
      precio: 1,
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
    expect(dto.descripcion).toBe('detalle');
  });
});
