import { dom } from "./dom.js";
import { setEasy, setMid, setHard } from "./game/setDificulty.js";
import { clampInt } from "./utils/math.js";
import { createState } from "./state.js";
import { renderBoard } from "./ui/render.js";
import { updateHUD, setMessage } from "./ui/hud.js";
import { startTimer, stopTimer } from "./ui/timer.js";
import { loadBestTime } from "./storage/bestTime.js";
import { createBoardHandlers } from "./ui/events.js";

let state = null;

setEasy(dom);

dom.easyBtn.addEventListener("click", () => setEasy(dom));
dom.midBtn.addEventListener("click", () => setMid(dom));
dom.hardBtn.addEventListener("click", () => setHard(dom));

dom.startBtn.addEventListener("click", startGame);

function startGame() {
  stopTimer(state);

  // las filas y columnas minimas son 4 y maximas 30
  const rows = clampInt(dom.rowsInput.value, 4, 30);
  const cols = clampInt(dom.colsInput.value, 4, 30);

  // las minas minimas son 3 y maximas la cantidad de casillas totales - 1
  const mines = clampInt(dom.minesInput.value, 3, rows * cols - 1);

  dom.rowsInput.value = rows;
  dom.colsInput.value = cols;
  dom.minesInput.value = mines;

  //Se crea el estado del tablero con las filas, columnas y minas
  state = createState(rows, cols, mines);

  //Establece las funciones del click derecho e izquierdo,
  //tambien las funciones y eventos de cada elemento en el tablero
  const handlers = createBoardHandlers({
    getState: () => state,
    dom,
  });

  //Se renderiza el tablero inicial
  renderBoard(state, dom, handlers);
  //Se inicializa el HUD base
  updateHUD(state, dom);
  setMessage(dom, "¡Suerte! Click izquierdo abre, click derecho establece bandera.");

  //Se inicializa el timer
  startTimer(state, dom);

  //Se carga el record anterior en la modalidad seleccionada si existe
  loadBestTime(state, dom);
}
