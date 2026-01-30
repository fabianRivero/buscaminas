//Cambia el mensaje del texto en el inicio con el texto escogido
export function setMessage(dom, text) {
  dom.msg.textContent = text;
}

//Cambia el texto en el HUD del DOM considerando las minas restantes
//restandolas con el numero de casillas flageadas
export function updateHUD(state, dom) {
  if (!state) return;
  const flags = countFlags(state);
  const left = Math.max(0, state.mines - flags);
  dom.minesLeft.textContent = String(left);
}

//Cuenta las casillas flageadas
function countFlags(state) {
  let f = 0;
  for (let r = 0; r < state.rows; r++) {
    for (let c = 0; c < state.cols; c++) {
      if (state.grid[r][c].flagged) f++;
    }
  }
  return f;
}
