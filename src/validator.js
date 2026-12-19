function isValidDate(value) {
  if (typeof value !== "string") {
    return false;
  }

  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
    return false;
  }

  const [day, month, year] = value.split("/").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCDate() === day &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCFullYear() === year
  );
}

export function validateDraw(draw) {
  // Validação do objeto
  if (!draw || typeof draw !== "object") {
    throw new Error("Concurso inválido");
  }

  // Validação do número do concurso
  if (!Number.isInteger(draw.Concurso) || draw.Concurso <= 0) {
    throw new Error("Número do concurso inválido");
  }

  if (!isValidDate(draw["Data do Sorteio"])) {
    throw new Error("Data do sorteio inválida");
  }

  // Construção do array de dezenas
  const dezenas = [
    draw.Bola1,
    draw.Bola2,
    draw.Bola3,
    draw.Bola4,
    draw.Bola5,
    draw.Bola6,
  ];

  // Validação dos valores
  const validNumbers = dezenas.every(
    (numero) => Number.isInteger(numero) && numero >= 1 && numero <= 60,
  );

  if (!validNumbers) {
    throw new Error("Dezenas inválidas");
  }

  // Verificação de duplicidade
  if (new Set(dezenas).size !== 6) {
    throw new Error("Dezenas duplicadas");
  }

  // Verificação da ordenação
  const sorted = dezenas.every(
    (numero, index) => index === 0 || numero > dezenas[index - 1],
  );

  if (!sorted) {
    throw new Error("Dezenas fora de ordem");
  }

  // Validação dos ganhadores
  const ganhadores = draw["Ganhadores 6 acertos"];

  if (!Number.isInteger(ganhadores) || ganhadores < 0) {
    throw new Error("Número de ganhadores inválido");
  }

  return true;
}

export function validateDatabase(database) {
  if (
    !database ||
    !Array.isArray(database.allResults) ||
    database.allResults.length === 0
  ) {
    throw new Error("Base histórica inválida");
  }

  const resultados = database.allResults;

  for (let i = 0; i < resultados.length; i++) {
    validateDraw(resultados[i]);

    if (resultados[i].Concurso !== i + 1) {
      throw new Error(`Sequência inválida no índice ${i}`);
    }
  }

  return true;
}
