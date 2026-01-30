import { randInt } from "../utils/math.js";
import { inBounds } from "../utils/grid.js";


//Esta funcion escoge una fila y columna del tablero y añade una mina 
//si esta casilla no tenia una mina previamente
export function placeMines(grid, rows, cols, mines) {
  let placed = 0;
  //se añaden minas hasta que el numero 
  //de minas escogidas sean igual a las minas puestas
  while (placed < mines) {
    const r = randInt(0, rows - 1);
    const c = randInt(0, cols - 1);
    if (!grid[r][c].mine) {
      grid[r][c].mine = true;
      placed++;
    }
  }
}

//Esta función determina las minas adyacentes 
export function computeAdjacents(grid, rows, cols) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      //si la casilla tiene una mina continua a la siguiente
      if (grid[r][c].mine) continue;
      //añade a la propiedad "adjacent" de la casilla la cantidad de minas adyacentes 
      grid[r][c].adjacent = countNeighborMines(grid, rows, cols, r, c);
    }
  }
}

//Esta función cuenta las minas adyacentes
function countNeighborMines(grid, rows, cols, r, c) {
  let count = 0;

  /*
  Se recorre cada casilla alrededor de la casilla que toca
  para ver si tiene una mina y contarla para determinar las minas adyacentes totales
  */
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      //La casilla grid[0][0] no cuenta porque es la misma casilla no las adyacentes
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr;
      const nc = c + dc;
      //grid[nr][nc] es la casilla adyacente que toca
      //inBounds decide si grid[nr][nc] esta dentro del tablero
      //Entonces, si esta dentro del tablero y tiene una mina 
      //se suma + 1 a las minas adyacentes    
      if (inBounds(nr, nc, rows, cols) && grid[nr][nc].mine) count++;
    }
  }
  return count;
}
