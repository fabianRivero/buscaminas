//devuelve true si la fila y columna esta dentro del tablero determinado
export function inBounds(r, c, rows, cols) {
  return r >= 0 && r < rows && c >= 0 && c < cols;
}
