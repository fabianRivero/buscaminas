//Empieza el timer y añadiendo el tiempo de cominezo en el state
//y obteninedo el timepo de diferencia entre el actual y el de comienzo
//cada 100ms con el setInterval y reflejándolo en el DOM 
export function startTimer(state, dom) {
  stopTimer(state);
  //se registra el tiempo de comienzo
  state.startTime = performance.now();
  //Se guarda el id del intervalo para detenerlo posteriormente
  state.timerId = setInterval(() => {
    const t = getElapsedSeconds(state);
    const min = Math.floor(t / 60);
    const sec = (t % 60).toFixed(1);
    //Se cambia el texto del timer en el DOM cada 100ms
    dom.time.textContent = `${min}:${sec.padStart(4, "0")}`;
  }, 100);
}

//Función que detiene el timer 
export function stopTimer(state) {
  //Se elimina el timerId que se crea al iniciar el timer para que 
  //se detenga la acción de setInterval
  if (state?.timerId) clearInterval(state.timerId);
  if (state) state.timerId = null;
}

//Función que diferencia el tiempo actual - el tiempo de comienzo
export function getElapsedSeconds(state) {
  if (!state) return 0;
  return (performance.now() - state.startTime) / 1000;
}
