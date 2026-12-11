// Assignment 1 - Locating Space, Locating Place
// A Goa beach shack, built only from a written description.

function setup() {
  let c = createCanvas(400, 400);
  c.parent("holder");
  noStroke();
}

function draw() {
  background(255, 196, 150);
  fill(255, 170, 110);
  rect(0, 120, 400, 130);

  blendMode(ADD);
  fill(255, 150, 50, 50);
  ellipse(300, 130, 170, 170);
  ellipse(300, 130, 110, 110);
  blendMode(BLEND);

  fill(255, 240, 200);
  ellipse(300, 130, 55, 55);

  fill(70, 115, 145);
  rect(0, 250, 400, 55);
  fill(255, 255, 255, 110);
  rect(0, 272, 400, 4);
  rect(0, 288, 400, 3);

  fill(234, 212, 176);
  rect(0, 305, 400, 95);

  drawShack(130, 305);
  drawUmbrella(60, 355, -0.25, 235, 90, 70);
  drawUmbrella(320, 378, 0.20, 90, 160, 200);
}

function drawShack(x, y) {
  push();
  translate(x, y);

  fill(152, 112, 62);
  triangle(-75, -45, 75, -45, 0, -100);

  fill(120, 85, 45);
  for (let i = -62; i < 70; i += 12) {
    rect(i, -52, 3, 7);
  }

  fill(88, 68, 52);
  rect(-60, -45, 120, 45);

  fill(115, 80, 48);
  rect(-68, -45, 8, 45);
  rect(60, -45, 8, 45);

  fill(192, 152, 102);
  rect(-20, -20, 40, 4);
  rect(-3, -16, 6, 16);
  fill(162, 122, 82);
  ellipse(-36, -8, 15, 6);
  ellipse(36, -8, 15, 6);

  pop();
}

function drawUmbrella(x, y, angle, r, g, b) {
  push();
  translate(x, y);
  rotate(angle);

  fill(120, 90, 60);
  rect(-2, -55, 4, 55);

  fill(r, g, b);
  arc(0, -55, 72, 42, PI, TWO_PI);

  pop();

  fill(242, 236, 226);
  rect(x + 14, y - 8, 42, 8);
  fill(180, 170, 160);
  rect(x + 16, y, 3, 8);
  rect(x + 50, y, 3, 8);
}
