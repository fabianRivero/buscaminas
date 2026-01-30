import { inBounds } from "../utils/grid.js";

/*
Esta función revela las casillas que no tienen 
minas o si no estan flageadas si estan adyacentes
a la casilla seleccionada y tambien a las casillas 
adyacentes a las adyacentes  
*/
export function revealCellBFS(state, sr, sc) {
  /*
  "q" es la lista con la que se registran casillas para analizar su 
  adyacencia y revelarla si corresponde. Se toma la primer casilla 
  del array y se analiza, despues, si esa casilla tiene una 
  casilla adyacente que no tiene minas adyacentes y ademas, no es 
  una mina, no esta flageada y no esta revelada previamente, se añade 
  a "q" para que pase el mismo analisis despues  
  */
  const q = [[sr, sc]];

  //mientras queden casillas en "q": 
  while (q.length) {
    //se quita el primer elemento de "q" con .shift
    const [r, c] = q.shift();
    //para tener la celda localizada en el tablero
    const cell = state.grid[r][c];

    //si estaba previamente revelada, flageada o es una mina
    //entonces se pasa a la siguiente casilla en "q"
    if (cell.revealed || cell.flagged || cell.mine) continue;

    //si no, la casilla se revela y se añade 1 al contador de casillas reveladas
    cell.revealed = true;
    state.revealedCount++;

    //Si la casilla tiene alguna mina adyacente, se pasa al siguiente elemento de "q"
    if (cell.adjacent !== 0) continue;

    /*
    Entonces para la siguiente parte solo quedan casillas que:
    - No tengan minas adyacentes 
    - Que no estan reveladas 
    - Que no esten flageadas
    - Que no sean minas
    */

    //Entonces se revisa las casillas adyacentes para ver si esas deben entrar a "q"
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        //Si es la misma casilla no se añade a "q"
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr
        const nc = c + dc;
        //Si la casilla adyacente no está dentro del tablero no se añade a "q"
        if (!inBounds(nr, nc, state.rows, state.cols)) continue;

        const ncell = state.grid[nr][nc];
        //Si la casilla no esta revelada, flageada y si no es una mina, entra a "q"
        //para que pase por el mismo proceso
        if (!ncell.revealed && !ncell.flagged && !ncell.mine) {
          q.push([nr, nc]);
        }
      }
    }
  }
}
