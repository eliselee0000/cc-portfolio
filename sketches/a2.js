// Assignment 2 - Face Generator
// calm <-> surprised. Click for a new face; the pupils follow the mouse.

let eyeSize, pupilSize, browGap, mouthW, mouthH, headH;

function setup() {
  let c = createCanvas(400, 400);
  c.parent("holder");
  noStroke();
  newFace();
}

function draw() {
  background(245, 235, 225);

  fill(255, 214, 180);
  ellipse(200, 200, 230, headH);

  fill(255);
  ellipse(150, 185, eyeSize, eyeSize);
  ellipse(250, 185, eyeSize, eyeSize);

  let px = map(mouseX, 0, width, -8, 8);
  let py = map(mouseY, 0, height, -8, 8);
  fill(40);
  ellipse(150 + px, 185 + py, pupilSize, pupilSize);
  ellipse(250 + px, 185 + py, pupilSize, pupilSize);

  fill(90, 60, 40);
  rect(122, 185 - eyeSize / 2 - browGap, 56, 8, 4);
  rect(222, 185 - eyeSize / 2 - browGap, 56, 8, 4);

  fill(150, 60, 60);
  ellipse(200, 280, mouthW, mouthH);
}

function newFace() {
  eyeSize   = random(28, 78);
  pupilSize = random(14, 26);
  browGap   = random(8, 40);
  mouthW    = random(55, 75);
  mouthH    = random(10, 90);
  headH     = random(250, 268);
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    newFace();
  }
}
