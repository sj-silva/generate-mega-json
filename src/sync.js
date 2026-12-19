import { getLatestDraw, getDraw } from "./api-client.js";
import { normalizeDraw } from "./normalizer.js";
import { validateDraw, validateDatabase } from "./validator.js";

export async function syncResults(database) {
  validateDatabase(database);

  const resultados = database.allResults;

  const ultimoLocal = resultados.at(-1).Concurso;

  const latestData = await getLatestDraw();

  const latestDraw = normalizeDraw(latestData);

  validateDraw(latestDraw);

  const ultimoRemoto = latestDraw.Concurso;

  console.log("Último concurso local:", ultimoLocal);
  console.log("Último concurso remoto:", ultimoRemoto);

  if (ultimoRemoto < ultimoLocal) {
    throw new Error("API desatualizada");
  }

  const novosResultados = [];

  for (let concurso = ultimoLocal + 1; concurso <= ultimoRemoto; concurso++) {
    console.log(`Recuperando concurso ${concurso}...`);

    const data = await getDraw(concurso);

    const resultado = normalizeDraw(data);

    validateDraw(resultado);

    if (resultado.Concurso !== concurso) {
      throw new Error(`Concurso ${concurso} incorreto`);
    }

    novosResultados.push(resultado);
  }

  const updatedDatabase = {
    ...database,
    allResults: [...resultados, ...novosResultados],
  };

  validateDatabase(updatedDatabase);

  return updatedDatabase;
}
