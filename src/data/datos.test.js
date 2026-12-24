import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { LINEAS, cotizar } from './pacas.js';
import { CATALOGOS, MARCAS, PRODUCTOS, TONOS } from './productos.js';

const linea = (id) => LINEAS.find((l) => l.id === id);

test('la Paca Emprendedor cuesta $500, vale $900 y deja $400', () => {
  assert.deepEqual(cotizar(linea('camisetas'), 5), {
    prendas: 60, inversion: 500, pvp: 900, ganancia: 400, hayStock: true, alternativas: [5, 10, 20],
  });
});

test('una paca sin precio publicado no inventa montos', () => {
  const c = cotizar(linea('camisetas'), 20);
  assert.equal(c.prendas, 240);
  assert.equal(c.inversion, null);
  assert.equal(c.ganancia, null);
});

test('sin stock suficiente ofrece solo los tamaños que alcanzan', () => {
  const c = cotizar(linea('sporty-chic'), 20);
  assert.equal(c.hayStock, false);
  assert.deepEqual(c.alternativas, [5, 10]);
});

test('rechaza tamaños de paca que no existen', () => {
  assert.throws(() => cotizar(linea('camisetas'), 7), RangeError);
});

test('cada marca tiene productos, catálogo PDF y al menos una línea de pacas', () => {
  for (const id of Object.keys(MARCAS)) {
    for (const lista of [PRODUCTOS, CATALOGOS, LINEAS]) assert.ok(lista.some((x) => x.marca === id), id);
  }
});

test('cada producto tiene foto, precios, colores conocidos y una página válida del PDF', () => {
  assert.equal(new Set(PRODUCTOS.map((p) => p.slug)).size, PRODUCTOS.length);
  for (const p of PRODUCTOS) {
    assert.ok(existsSync(`src/assets/productos/${p.slug}.webp`), `falta la foto de ${p.nombre}`);
    assert.ok(p.precios.every(([t, v]) => t && v > 0), `precio incompleto en ${p.nombre}`);
    for (const c of p.colores.flatMap((c) => c.split(' + '))) assert.ok(TONOS[c], `${p.nombre}: falta el tono ${c}`);
    const cat = CATALOGOS.find((c) => c.id === p.catalogo);
    assert.equal(cat.marca, p.marca, `${p.nombre}: catálogo de otra marca`);
    assert.ok(p.pagina > 1 && p.pagina < cat.guia, `${p.nombre}: página ${p.pagina}`);
    assert.ok(existsSync(`public${cat.archivo}`));
  }
});
