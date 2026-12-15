function calcularDescuento(cliente, item) {
  if (item.rebajado) {
    throw new Error('No se aplica descuento a artículos ya rebajados');
  }

  const descuento = cliente.tipo === 'mayorista'
    ? cliente.descuentoMayorista
    : 0;

  return item.precio * (1 - descuento);
}

module.exports = { calcularDescuento };
