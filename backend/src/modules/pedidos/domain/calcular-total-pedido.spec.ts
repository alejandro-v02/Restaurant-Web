import { calcularTotalPedido } from './calcular-total-pedido';

describe('calcularTotalPedido', () => {
  it('sums item prices without floating-point cent errors', () => {
    expect(
      calcularTotalPedido([
        { cantidad: 1, precioUnitario: 0.1 },
        { cantidad: 1, precioUnitario: 0.2 },
      ]),
    ).toBe(0.3);
  });

  it('multiplies quantities before returning a two-decimal total', () => {
    expect(calcularTotalPedido([{ cantidad: 3, precioUnitario: 12.35 }])).toBe(
      37.05,
    );
  });
});
