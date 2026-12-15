const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { calcularDescuento } = require('./descuentos');

describe('calcularDescuento', () => {
  it('aplica el porcentaje configurado a clientes mayoristas', () => {
    assert.equal(
      calcularDescuento(
        { tipo: 'mayorista', descuentoMayorista: 0.2 },
        { precio: 100, rebajado: false }
      ),
      80
    );
  });

  it('no aplica descuento a clientes que no son mayoristas', () => {
    assert.equal(
      calcularDescuento(
        { tipo: 'minorista', descuentoMayorista: 0.2 },
        { precio: 100, rebajado: false }
      ),
      100
    );
  });

  it('rechaza artículos que ya están rebajados', () => {
    assert.throws(
      () => calcularDescuento(
        { tipo: 'mayorista', descuentoMayorista: 0.2 },
        { precio: 100, rebajado: true }
      ),
      /artículos ya rebajados/
    );
  });
});
