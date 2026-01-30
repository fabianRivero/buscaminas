//Función para renderizar el tablero inicial y establecer los eventos en cada casilla 
export function renderBoard(state, dom, { onLeftClick, onRightClick }) {
  dom.board.innerHTML = "";
  dom.board.style.gridTemplateColumns = `repeat(${state.cols}, 35px)`;
  
  //Se le dan cada casilla sus propiedades y eventos de click
  for (let r = 0; r < state.rows; r++) {
    for (let c = 0; c < state.cols; c++) {
      const btn = document.createElement("button");
      btn.className = "cell";
      btn.type = "button";
      btn.dataset.r = r;
      btn.dataset.c = c;

      btn.addEventListener("click", onLeftClick);
      btn.addEventListener("contextmenu", onRightClick);

      dom.board.appendChild(btn);
    }
  }

  //Se refleja las casillas iniciales en el DOM
  syncAllCellsToDOM(state, dom);
}

//Cambia las clases de todas las casillas si se debe hacer
//para los cambios propicios en el DOM
export function syncAllCellsToDOM(state, dom) {
  for (let r = 0; r < state.rows; r++) {
    for (let c = 0; c < state.cols; c++) {
      syncCellToDOM(state, dom, r, c);
    }
  }
}


//Esta función actualiza las casillas para que se reflejen en el  DOM despues de la acción  
export function syncCellToDOM(state, dom, r, c) {
  //Se obtiene la casilla
  const btn = getCellBtn(dom, r, c);
  const cell = state.grid[r][c];
  if (!btn) return;

  //Con el click izquierdo cambia la clase a revelado para el DOM
  btn.classList.toggle("revealed", cell.revealed);
  
  btn.classList.toggle("flagged", cell.flagged);

  
  if (cell.revealed) {
    //Si la casilla tiene una mina se añade el ícono de la mina y la clase "mine" 
    if (cell.mine) {
      btn.textContent = "💣";
      //Solo si la casilla es una mina se añade la clase que permite el estilo de mina
      btn.classList.add("mine");
    } 
    //Si tiene minas adyacentes se añade el numero de adyacentes en la casilla revelada
    else if (cell.adjacent > 0) {
      btn.textContent = String(cell.adjacent);
      btn.classList.remove("mine");
    } else {
      //Si la casilla revelada no tiene minas adyacentes ni son minas, se quedan vacias 
      btn.textContent = "";
      btn.classList.remove("mine");
    }
  } else {
    //Solo se llega a este punto con el click derecho
    //Se añade el icono de flag si no tenia uno, si tenía uno, se quita.
    btn.classList.remove("mine");
    btn.textContent = cell.flagged ? "🚩" : "";
  }
}

//Esta función es para identificar la casilla clickada
export function getCellBtn(dom, r, c) {
  return dom.board.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
}
