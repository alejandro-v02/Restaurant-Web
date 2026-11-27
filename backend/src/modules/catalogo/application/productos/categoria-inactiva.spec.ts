import { BadRequestException } from '@nestjs/common';
import { CrearProductoUseCase } from './crear-producto.use-case';
import { ActualizarProductoUseCase } from './actualizar-producto.use-case';
import { Producto } from '../../domain/entities/producto.entity';
import type { ProductoRepository } from '../../domain/ports/producto.repository.port';
import type { CategoriaRepository } from '../../domain/ports/categoria.repository.port';

describe('product category availability', () => {
  it('does not create a product in an inactive category', async () => {
    const save = jest.fn();
    const productRepository = { save } as unknown as ProductoRepository;
    const categoryRepository = {
      findById: jest
        .fn()
        .mockResolvedValue({ id: 'category-1', activo: false }),
    } as unknown as CategoriaRepository;
    const useCase = new CrearProductoUseCase(
      productRepository,
      categoryRepository,
    );

    await expect(
      useCase.execute({
        categoriaId: 'category-1',
        nombre: 'Producto',
        precio: 10,
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(save).not.toHaveBeenCalled();
  });

  it('does not move a product to an inactive category', async () => {
    const product = new Producto({
      id: 'product-1',
      categoriaId: 'category-1',
      nombre: 'Producto',
      precio: 10,
    });
    const save = jest.fn();
    const productRepository = {
      findById: jest.fn().mockResolvedValue(product),
      save,
    } as unknown as ProductoRepository;
    const categoryRepository = {
      findById: jest
        .fn()
        .mockResolvedValue({ id: 'category-2', activo: false }),
    } as unknown as CategoriaRepository;
    const useCase = new ActualizarProductoUseCase(
      productRepository,
      categoryRepository,
    );

    await expect(
      useCase.execute('product-1', { categoriaId: 'category-2' }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(save).not.toHaveBeenCalled();
  });
});
