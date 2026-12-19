import { readFile, writeFile, rename } from "node:fs/promises";

export async function saveResults(data, filename) {
  const filePath = new URL(`../data/${filename}`, import.meta.url);
  const tempPath = new URL(`../data/${filename}.tmp`, import.meta.url);

  const jsonData = JSON.stringify(data, null, 2);

  await writeFile(tempPath, jsonData, "utf8");
  await rename(tempPath, filePath);
}

export async function loadResults(filename) {
  const filePath = new URL(`../data/${filename}`, import.meta.url);

  const json = await readFile(filePath, "utf8");

  return JSON.parse(json);
}
