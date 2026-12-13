// The brand rules the renderers check on every card and voice line (brand/card-rules.mjs).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { broken, flagged } from './card-rules.mjs';

test('a price or a long dash stops a render, wherever it is in the card', () => {
  assert.equal(broken({ layout: 'verdict', title: 'Un solo pago.', body: 'Sin mensualidad.' }).length, 0);
  assert.equal(broken({ layout: 'verdict', title: 'Hoy a $57' }).length, 1);
  assert.equal(broken([{ device: { rows: [{ label: 'Stand', value: '57 dólares' }] } }]).length, 1);
  assert.equal(broken({ title: 'Pide a todos — siempre' }).length, 1);
});

test('gating, promised stars and rewards are flagged for the editor', () => {
  assert.equal(flagged({ title: 'Tus clientes se van contentos.', title_em: 'Nadie les pide la reseña.' }).length, 0);
  assert.equal(flagged({ bubble: 'Si te gustó, déjanos 5 estrellas.' }).length, 2);
  assert.equal(flagged({ say: 'Un café gratis por tu reseña.' }).length, 1);
  assert.equal(flagged({ body: 'El chip NFC abre tu página.' }).length, 1);
});
