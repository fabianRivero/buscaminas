//Función que registra la modalidad de juego determinada tomando en cuanta
//filas/columnas/cantidad de minas para usarlo como key para el localStorage
export function storageKey(state) {
  return `best_${state.rows}x${state.cols}_${state.mines}`;
}

//Carga el mejor tiempo en la modalidad que se escojió si existe y lo renderiza en el DOM
export function loadBestTime(state, dom) {
  if (!state) return;
  const key = storageKey(state);
  const best = localStorage.getItem(key);
  dom.bestTime.textContent = best ? `${Number(best).toFixed(1)}s` : "—";
}

//Función que guarda el mejor tiempo si este tiempo mejora al anterior record
export function saveBestTimeIfNeeded(state, timeSeconds) {
  //Se guarda el el localStorage registrando filas/columnas/cantidad de minas
  //para records diferentes en diferentes modalidades de juego
  const key = storageKey(state);
  const best = localStorage.getItem(key);
  if (!best || timeSeconds < Number(best)) {
    localStorage.setItem(key, String(timeSeconds));
  }
}
