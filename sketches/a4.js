// Assignment 4 - Exquisite Corpse
// head = Chay's rat / torso = Tara's tiger / legs = Elise's robot

let GREY, PINK, DARK, ORANGE, CREAM, RED, METAL;

function setup() {
  let c = createCanvas(400, 600);
  c.parent("holder");

  GREY   = color(214, 210, 205);
  PINK   = color(242, 190, 190);
  DARK   = color(38, 38, 44);
  ORANGE = color(243, 124, 38);
  CREAM  = color(252, 246, 234);
  RED    = color(226, 46, 38);
  METAL  = color(220, 218, 212);

  strokeWeight(3);
  stroke(DARK);
}

function draw() {
  background(248, 245, 238);
  drawRatHead(190, 105);
  drawTigerTorso(200, 300);
  drawRobotLegs(200, 495);
}

function drawRatHead(x, y) {
  push();
  translate(x, y);

  fill(GREY);
  ellipse(-40, -46, 62, 62);
  ellipse(26, -52, 62, 62);
  fill(PINK);
  ellipse(-40, -46, 36, 36);
  ellipse(26, -52, 36, 36);

  fill(GREY);
  triangle(0, -18, 92, 14, 0, 38);
  ellipse(-6, 0, 116, 94);

  fill(DARK);
  ellipse(90, 14, 13, 13);
  ellipse(10, -12, 12, 12);

  line(70, 18, 102, 28);
  line(70, 22, 100, 44);

  fill(GREY);
  rect(0, 36, 30, 70, 4);

  pop();
}

function drawTigerTorso(x, y) {
  push();
  translate(x, y);

  fill(RED);
  rect(-66, -86, 26, 120, 13);
  rect(40, -86, 26, 120, 13);

  fill(ORANGE);
  rect(-92, -74, 36, 128, 18);
  rect(56, -74, 36, 128, 18);

  fill(CREAM);
  ellipse(-74, 42, 30, 26);
  ellipse(74, 42, 30, 26);

  fill(ORANGE);
  rect(-54, -92, 108, 190, 32);

  fill(RED);
  rect(-44, -90, 17, 112, 8);
  rect(27, -90, 17, 112, 8);

  fill(CREAM);
  ellipse(0, 30, 58, 104);

  fill(DARK);
  rect(-7, -88, 14, 14, 3);
  triangle(-10, -72, 10, -72, 0, -24);

  strokeWeight(5);
  line(-48, -56, -30, -50);
  line(-50, -20, -32, -14);
  line(-48, 16, -30, 22);
  line(48, -56, 30, -50);
  line(50, -20, 32, -14);
  line(48, 16, 30, 22);
  line(-84, -46, -66, -40);
  line(-84, -6, -66, 0);
  line(84, -46, 66, -40);
  line(84, -6, 66, 0);
  strokeWeight(3);

  pop();
}

function drawRobotLegs(x, y) {
  push();
  translate(x, y);

  fill(METAL);
  rect(-54, -96, 108, 44, 16);

  drawOneLeg(-28, -8);
  drawOneLeg(28, 8);

  pop();
}

function drawOneLeg(hipX, lean) {
  let kneeX = hipX + lean;

  strokeWeight(20);
  stroke(DARK);
  line(hipX, -56, kneeX, 6);
  strokeWeight(14);
  stroke(METAL);
  line(hipX, -56, kneeX, 6);

  strokeWeight(20);
  stroke(DARK);
  line(kneeX, 6, kneeX, 62);
  strokeWeight(14);
  stroke(METAL);
  line(kneeX, 6, kneeX, 62);

  stroke(DARK);
  strokeWeight(3);

  fill(METAL);
  ellipse(kneeX, 6, 26, 26);
  rect(kneeX - 34, 62, 68, 24, 10);
}
