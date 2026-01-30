//Se establece una cantidad de filas, columnas y minas deacuerdo a la dificultad

export function setEasy(dom) {
  dom.rowsInput.value = 5;
  dom.colsInput.value = 5;
  dom.minesInput.value = 8;
}

export function setMid(dom) {
  dom.rowsInput.value = 9;
  dom.colsInput.value = 9;
  dom.minesInput.value = 20;
}

export function setHard(dom) {
  dom.rowsInput.value = 10;
  dom.colsInput.value = 20;
  dom.minesInput.value = 40;
}
