import { loadResults, saveResults } from "./src/storage.js";
import { syncResults } from "./src/sync.js";

const FILENAME = "lottery-results.json";

try {
  const database = await loadResults(FILENAME);

  const updatedDatabase = await syncResults(database);

  const totalAnterior = database.allResults.length;

  const totalAtual = updatedDatabase.allResults.length;

  const novosConcursos = totalAtual - totalAnterior;

  console.log("Total anterior:", totalAnterior);

  console.log("Total atualizado:", totalAtual);

  console.log("Novos concursos:", novosConcursos);

  if (novosConcursos > 0) {
    await saveResults(updatedDatabase, FILENAME);

    console.log("Arquivo atualizado com sucesso.");
  } else {
    console.log("A base já está atualizada.");
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
