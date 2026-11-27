interface ItemConPrecio {
  cantidad: number;
  precioUnitario: number;
}

export function calcularTotalPedido(items: ItemConPrecio[]): number {
  const totalEnCentavos = items.reduce(
    (total, item) =>
      total + Math.round(item.precioUnitario * 100) * item.cantidad,
    0,
  );
  return totalEnCentavos / 100;
}
