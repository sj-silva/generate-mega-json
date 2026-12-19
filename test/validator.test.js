import test from "node:test";
import assert from "node:assert/strict";

import { validateDraw, validateDatabase } from "../src/validator.js";

const validDraw = {
  Concurso: 3099,
  "Data do Sorteio": "15/12/2026",
  Bola1: 28,
  Bola2: 30,
  Bola3: 33,
  Bola4: 43,
  Bola5: 51,
  Bola6: 57,
  "Ganhadores 6 acertos": 1,
};

test("Aceita um concurso válido", () => {
  assert.equal(validateDraw(validDraw), true);
});

test("Rejeita número de concurso inválido", () => {
  const draw = {
    ...validDraw,
    Concurso: 0,
  };

  assert.throws(() => validateDraw(draw), /Número do concurso inválido/);
});

test("Rejeita dezenas fora do intervalo", () => {
  const draw = {
    ...validDraw,
    Bola6: 61,
  };

  assert.throws(() => validateDraw(draw), /Dezenas inválidas/);
});

test("Rejeita dezenas duplicadas", () => {
  const draw = {
    ...validDraw,
    Bola3: 30,
  };

  assert.throws(() => validateDraw(draw), /Dezenas duplicadas/);
});

test("Rejeita dezenas fora de ordem", () => {
  const draw = {
    ...validDraw,
    Bola3: 29,
  };

  assert.throws(() => validateDraw(draw), /Dezenas fora de ordem/);
});

test("Rejeita número negativo de ganhadores", () => {
  const draw = {
    ...validDraw,
    "Ganhadores 6 acertos": -1,
  };

  assert.throws(() => validateDraw(draw), /Número de ganhadores inválido/);
});

test("Rejeita uma data inexistente", () => {
  const draw = {
    ...validDraw,
    "Data do Sorteio": "31/02/2026",
  };

  assert.throws(() => validateDraw(draw), /Data do sorteio inválida/);
});

test("Aceita uma data em ano bissexto", () => {
  const draw = {
    ...validDraw,
    "Data do Sorteio": "29/02/2024",
  };

  assert.equal(validateDraw(draw), true);
});

test("Rejeita uma base histórica vazia", () => {
  assert.throws(
    () => validateDatabase({ allResults: [] }),
    /Base histórica inválida/,
  );
});

test("Rejeita lacunas na sequência de concursos", () => {
  const database = {
    allResults: [
      { ...validDraw, Concurso: 1 },
      { ...validDraw, Concurso: 3 },
    ],
  };

  assert.throws(() => validateDatabase(database), /Sequência inválida/);
});
