const BASE_URL = "https://loteriascaixa-api.herokuapp.com/api/megasena";

async function request(concurso) {
  const response = await fetch(`${BASE_URL}/${concurso}`, {
    headers: {
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

export async function getLatestDraw() {
  return request("latest");
}

export async function getDraw(concurso) {
  return request(concurso);
}
