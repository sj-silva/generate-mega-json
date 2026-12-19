export function normalizeDraw(data) {
  if (!data || typeof data !== "object") {
    throw new Error("Resposta da API inválida");
  }

  if (!Array.isArray(data.dezenas) || data.dezenas.length !== 6) {
    throw new Error("Quantidade de dezenas inválida");
  }

  if (!Array.isArray(data.premiacoes)) {
    throw new Error("Premiações inválidas");
  }

  if (
    !data.dezenas.every(
      (dezena) => typeof dezena === "string" && /^\d{1,2}$/.test(dezena),
    )
  ) {
    throw new Error("Formato das dezenas inválido");
  }

  const dezenas = data.dezenas.map(Number);

  const sena = data.premiacoes.find((premio) => premio.faixa === 1);

  if (!sena) {
    throw new Error("Premiação da Sena não encontrada");
  }

  return {
    Concurso: data.concurso,
    "Data do Sorteio": data.data,
    Bola1: dezenas[0],
    Bola2: dezenas[1],
    Bola3: dezenas[2],
    Bola4: dezenas[3],
    Bola5: dezenas[4],
    Bola6: dezenas[5],
    "Ganhadores 6 acertos": sena.ganhadores,
  };
}
