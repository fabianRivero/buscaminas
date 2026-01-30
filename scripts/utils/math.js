//Escoge un numero aleatorio entre dos numeros establecidos
export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

//Fuerza que el numero escogido este entre un mínimo y máximo establecido
//Si el numero escogido es menor que el mínimo, se toma el mínimo; 
//si es mayor, se toma el máximo
//Si no se introduce un numero, se toma el mínimo
export function clampInt(v, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.trunc(n)));
}
