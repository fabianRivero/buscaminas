import { revealCellBFS } from "../game/reveal.js";
import { syncAllCellsToDOM, syncCellToDOM, getCellBtn } from "./render.js";
import { setMessage, updateHUD } from "./hud.js";
import { stopTimer, getElapsedSeconds } from "./timer.js";
import { saveBestTimeIfNeeded, loadBestTime } from "../storage/bestTime.js";

//Función para crear los eventos de click derecho e izquierdo
export function createBoardHandlers({ getState, dom }) {
  //Función del click izquierdo
  function onLeftClick(e) {
    const state = getState();
    if (!state || state.gameOver) return;

    //se obtiene la fila y columna de la casilla clickada con 
    //la propiedad data-r y data-c añadido en cada casilla
    const r = Number(e.currentTarget.dataset.r);
    const c = Number(e.currentTarget.dataset.c);
    //asi identificamos la casilla en el tablero 
    const cell = state.grid[r][c];

    //Si la casilla es con bandera o revelada, el click no hace nada
    if (cell.revealed || cell.flagged) return;

    //Si la casilla tiene una mina se activa la función de perder el juego
    if (cell.mine) {
      loseGame(state, dom, r, c);
      return;
    }

    //Función para revelar la casilla clickada si corresponde y revelar las 
    //demas adyacentes si estas forman una "burbuja" de casillas vacias
    revealCellBFS(state, r, c);

    //Función que refleja los cambios en el DOM
    syncAllCellsToDOM(state, dom);

    //Averigua la condición de victoria y hace los cambios correspondientes si se cumple
    checkWin(state, dom);

    //Cambia el hud con los cambios de minas restantes
    updateHUD(state, dom);
  }

  //Función del click derecho
  function onRightClick(e) {
    e.preventDefault();
    const state = getState();
    if (!state || state.gameOver) return;

    //se obtiene la fila y columna de la casilla clickada con 
    //la propiedad data-r y data-c añadido en cada casilla
    const r = Number(e.currentTarget.dataset.r);
    const c = Number(e.currentTarget.dataset.c);
    const cell = state.grid[r][c];

    //Si la casilla esta previamente revelada no hace nada
    if (cell.revealed) return;

    //Si la casilla esta flageada quita el flag, si no, añade el flag 
    cell.flagged = !cell.flagged;

    //Función que refleja el cambio de la casilla en el DOM
    syncCellToDOM(state, dom, r, c);

    //Cambia el hud con los cambios de minas restantes
    updateHUD(state, dom);
  }

  return { onLeftClick, onRightClick };
}

function loseGame(state, dom, hitR, hitC) {
  state.gameOver = true;
  stopTimer(state);
  setMessage(dom, "Game Over. Pisaste una mina.");

  for (let r = 0; r < state.rows; r++) {
    for (let c = 0; c < state.cols; c++) {
      const cell = state.grid[r][c];
      if (cell.mine) cell.revealed = true;
    }
  }

  syncAllCellsToDOM(state, dom);
  const hitBtn = getCellBtn(dom, hitR, hitC);
  if (hitBtn) hitBtn.classList.add("mine");
}

//Función que averigua si la condición de victoria se cumple
//y cambia el estado si se cumple
function checkWin(state, dom) {
  const safeCells = state.rows * state.cols - state.mines;
  //Si la cantidad de casillas reveladas es igual a las casillas sin minas
  //(condición de victoria) las casillas con minas (las restantes) se flaggean
  if (state.revealedCount === safeCells) {
    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        const cell = state.grid[r][c];
        if (cell.mine) cell.flagged = true;
      }
    }
    
    //Se cambia el estado de gameOver
    state.gameOver = true;
    //Se deteiene el timer
    stopTimer(state);
    //Se raliza el último cambio del estado de las casillas en el DOM
    syncAllCellsToDOM(state, dom);
    //Obtenemos el timepo final
    const t = getElapsedSeconds(state);
    setMessage(dom, `🎉 ¡Ganaste! Tiempo: ${t.toFixed(1)}s`);
    
    //Guarda el tiempo de la modalidad de juego si es un nuevo record
    saveBestTimeIfNeeded(state, t);

    //Carga el mejor tiempo de la modalidad y lo renderiza
    loadBestTime(state, dom);
  }
}
