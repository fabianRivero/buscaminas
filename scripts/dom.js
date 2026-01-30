const $ = (sel) => document.querySelector(sel);

export const dom = {
  rowsInput: $("#rows"),
  colsInput: $("#cols"),
  minesInput: $("#mines"),
  startBtn: $("#startBtn"),
  easyBtn: $("#easy"),
  midBtn: $("#mid"),
  hardBtn: $("#hard"),

  board: $("#board"),
  time: $("#time"),
  minesLeft: $("#minesLeft"),
  bestTime: $("#bestTime"),
  msg: $("#message"),
};
