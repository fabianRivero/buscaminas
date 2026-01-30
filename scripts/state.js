import { placeMines, computeAdjacents } from "./game/mines.js";

export function createState(rows, cols, mines) {

  //Se crea el tablero en blanco con las columnas y filas que se escogen
  const grid = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      mine: false,
      revealed: false,
      flagged: false,
      adjacent: 0,
    }))
  );

  //Función para plantar minas aleatoriamente
  placeMines(grid, rows, cols, mines);

  //Función que establece las minas adyacentes de cada casilla
  computeAdjacents(grid, rows, cols);

  //retorna el estado inicial del tablero
  return {
    rows, cols, mines,
    grid,
    revealedCount: 0,
    gameOver: false,
    startTime: performance.now(),
    timerId: null,
  };
}
