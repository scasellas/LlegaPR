// A Reel's captions and timing (brand/reel-captions.mjs), and the word timing a clip without
// any gets (brand/voice.mjs, spread).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chunks, land, sentences, starts } from './reel-captions.mjs';
import { spread } from './voice.mjs';

/** A line as the voice module gives it: each word 0.3 s after the last. */
const said = (line) => line.split(' ').map((text, i) => ({ text, start: i * 0.3, end: i * 0.3 + 0.25 }));
const shown = (line, opts) => chunks(said(line), opts).map((c) => c.words.map((w) => w.text).join(' '));

test('captions break where a person would pause, never on a word that leans on the next', () => {
  assert.deepEqual(shown('Te preguntó el precio el lunes. El jueves: ¿busco en otro lado?'), [
    'Te preguntó',
    'el precio el lunes',
    'El jueves',
    '¿busco en otro lado?',
  ]);
  assert.deepEqual(shown('Si no puedes contestar ahora, márcalo como no leído.'), [
    'Si no puedes',
    'contestar ahora',
    'márcalo',
    'como no leído',
  ]);
  assert.deepEqual(shown('Pon el horario en tu bio y en Google; los precios y cómo pagar, en tu página web.'), [
    'Pon el horario',
    'en tu bio',
    'y en Google',
    'los precios',
    'y cómo pagar',
    'en tu página web',
  ]);
});

test('a caption keeps the question marks and drops the stops; no chunk is over its limits', () => {
  const all = shown('¿A qué hora abren? ¿Cuánto cuesta? ¿Aceptan ATH Móvil? Una y otra vez.');
  assert.deepEqual(all, ['¿A qué hora abren?', '¿Cuánto cuesta?', '¿Aceptan ATH Móvil?', 'Una y otra vez']);
  for (const c of shown('En el blog te explico cómo poner respuestas automáticas. Link en la bio.')) {
    assert.ok(c.length <= 20 || !c.includes(' '), c);
    assert.ok(c.split(' ').length <= 4, c);
  }
});

test('a chunk stays up until the next one, and the words keep their times', () => {
  const c = chunks(said('Antes de cerrar, revisa los no leídos. Son cinco minutos.'));
  assert.equal(c[0].t0, 0);
  assert.equal(c[0].t1, c[1].t0);
  assert.equal(c[1].words[0].start, c[1].t0);
  const last = c[c.length - 1];
  assert.equal(last.t1, Math.round((last.words[last.words.length - 1].end + 0.35) * 100) / 100);
});

test('starts gives the second each sentence begins', () => {
  assert.deepEqual(starts(said('¿A qué hora abren? ¿Cuánto cuesta? Una y otra vez.')), [0, 1.2, 1.8]);
  assert.deepEqual(starts(said('El jueves: ¿busco en otro lado?')), [0, 0.6]);
});

test('a clip without timing gets its words spread by their length', () => {
  const w = spread('Hola, «¿cuánto cuesta?»', 3);
  assert.deepEqual(
    w.map((x) => x.text),
    ['Hola,', '¿cuánto', 'cuesta?'],
  );
  assert.equal(w[0].start, 0);
  assert.equal(w[2].end, 3);
  assert.ok(w[1].start > w[0].start && w[2].start > w[1].start);
});

test('a row lands on the sentence that names it, not just the next one', () => {
  // The line opens with a question no row shows: the rows wait for their own sentences.
  const line = said(
    '¿Ya diste el código? Quita de tu perfil a quien no conozcas. Cambia la contraseña. Activa la verificación en dos pasos.',
  );
  const at = sentences(line).map((s) => s.t);
  assert.deepEqual(land(['Quita a quien no conozcas', 'Cambia la contraseña', 'Verificación en dos pasos'], line), [
    at[1],
    at[2],
    at[3],
  ]);
  // A chat: the second message lands where the voice quotes it, after the day is named.
  const hook = said('Te preguntó el precio el lunes. El jueves: ¿busco en otro lado?');
  assert.deepEqual(land(['Hola, ¿cuánto cuesta el alisado?', '¿Todavía están abiertos o busco en otro lado?'], hook), [
    0,
    sentences(hook)[2].t,
  ]);
});

test('rows nobody names take the sentences in order, and too few sentences gives nothing', () => {
  const line = said('Uno va primero. Dos va después. Tres cierra.');
  assert.deepEqual(
    land(['Alfa', 'Beta', 'Gamma'], line),
    sentences(line).map((s) => s.t),
  );
  assert.equal(land(['Alfa', 'Beta', 'Gamma'], said('Una sola oración aquí.')), null);
  assert.equal(land([], line), null);
});

test('rows listed inside one sentence land a little before their own words', () => {
  const line = said(
    'Si te piden dinero para verificar tu negocio, el código de verificación o que marques un número, es señal de estafa.',
  );
  const at = (word) => line.find((w) => w.text.startsWith(word)).start;
  const got = land(['Dinero para «verificar»', 'El código de verificación', 'Que marques un número'], line);
  const near = (n) => Math.round(n * 100) / 100;
  assert.equal(got[0], near(at('dinero') - 0.6));
  assert.equal(got[1], near(at('código') - 0.6)); // "verificar" earlier in the line is the first row's word, not this one's
  assert.equal(got[2], near(at('marques') - 0.6));
  // A row the line never names: no timing from words; with too few clauses, none at all.
  assert.equal(land(['Alfa', 'Beta'], said('Una cosa sola sin comas aquí.')), null);
});
