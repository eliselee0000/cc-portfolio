// Assignment 5 - Optical Illusion
// "WHO'S HOME" : a city facade where the windows never stop moving.

let cols = 30;
let rows = 30;
let cell = 20;

function setup() {
  let c = createCanvas(600, 600);
  c.parent("holder");
  noStroke();
  frameRate(10);
}

function draw() {
  background(6, 8, 20);

  for (let i = 0; i < cols; i++) {
    let roof = 120 + (i % 5) * 50 + (i % 4) * 25;

    for (let j = 0; j < rows; j++) {
      let x = i * cell;
      let y = j * cell;

      if (y < roof) {
        // sky : leave it dark
      } else {
        let step = (i + j + frameCount) % 12;

        if (step < 2) {
          fill(0, 240, 220);
        } else if (step < 4) {
          fill(255, 70, 150);
        } else if (step < 7) {
          fill(60, 50, 120);
        } else {
          fill(22, 26, 48);
        }

        rect(x + 3, y + 3, cell - 6, cell - 6);
      }
    }
  }
}
