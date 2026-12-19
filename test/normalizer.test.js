import test from "node:test";
import assert from "node:assert/strict";

import { normalizeDraw } from "../src/normalizer.js";

const apiData = {
  concurso: 3099,
  data: "15/12/2026",
  dezenas: ["28", "30", "33", "43", "51", "57"],
  premiacoes: [
    {
      faixa: 1,
      ganhadores: 1,
    },
  ],
};

test("Normaliza corretamente um concurso", () => {
  const resultado = normalizeDraw(apiData);

  const esperado = {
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

  assert.deepEqual(resultado, esperado);
});

test("Rejeita resposta sem dezenas", () => {
  const data = {
    ...apiData,
    dezenas: undefined,
  };

  assert.throws(() => normalizeDraw(data), /Quantidade de dezenas inválida/);
});

test("Rejeita quantidade incorreta de dezenas", () => {
  const data = {
    ...apiData,
    dezenas: ["28", "30", "33"],
  };

  assert.throws(() => normalizeDraw(data), /Quantidade de dezenas inválida/);
});

test("Rejeita dezenas com formato inválido", () => {
  const data = {
    ...apiData,
    dezenas: ["28", "30", "abc", "43", "51", "57"],
  };

  assert.throws(() => normalizeDraw(data), /Formato das dezenas inválido/);
});

test("Rejeita ausência da premiação da Sena", () => {
  const data = {
    ...apiData,
    premiacoes: [],
  };

  assert.throws(() => normalizeDraw(data), /Premiação da Sena não encontrada/);
});
