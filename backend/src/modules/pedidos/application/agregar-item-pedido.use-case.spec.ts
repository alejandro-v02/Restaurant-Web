import { BadRequestException } from '@nestjs/common';
import { AgregarItemPedidoUseCase } from './agregar-item-pedido.use-case';
import { EstadoPedido, Pedido } from '../domain/entities/pedido.entity';
import type { PedidoRepository } from '../domain/ports/pedido.repository.port';
import type { PedidoItemRepository } from '../domain/ports/pedido-item.repository.port';
import type { MesaRepository } from '../../mesas/domain/ports/mesa.repository.port';
import type { ProductoRepository } from '../../catalogo/domain/ports/producto.repository.port';

describe('AgregarItemPedidoUseCase', () => {
  it('does not reopen the kitchen workflow when the product is unavailable', async () => {
    const pedido = new Pedido({
      id: 'pedido-1',
      mesaId: 'mesa-1',
      estado: EstadoPedido.SERVIDO,
    });
    const savePedido = jest.fn();
    const pedidoRepository = {
      findById: jest.fn().mockResolvedValue(pedido),
      save: savePedido,
    } as unknown as PedidoRepository;
    const pedidoItemRepository = {} as PedidoItemRepository;
    const mesaRepository = {} as MesaRepository;
    const productoRepository = {
      findById: jest
        .fn()
        .mockResolvedValue({ id: 'producto-1', disponible: false }),
    } as unknown as ProductoRepository;
    const useCase = new AgregarItemPedidoUseCase(
      pedidoRepository,
      pedidoItemRepository,
      mesaRepository,
      productoRepository,
    );

    await expect(
      useCase.execute('pedido-1', 'supervisor-1', true, {
        productoId: 'producto-1',
        cantidad: 1,
      }),
    ).rejects.toBeInstanceOf(BadRequestException);

    expect(pedido.estado).toBe(EstadoPedido.SERVIDO);
    expect(savePedido).not.toHaveBeenCalled();
  });
});
