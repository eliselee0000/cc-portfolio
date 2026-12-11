// Assignment 3 - Time in the Sun

let startTime;
let duration = 180000;

function setup() {
  let c = createCanvas(600, 600);
  c.parent("holder");
  startTime = millis();
}

function draw() {
  // Total elapsed time keeps increasing
  let elapsed = millis() - startTime;

  // Limit only the tanning and sunset animation
  let time;

  if (elapsed < duration) {
    time = elapsed;
  } else {
    time = duration;
  }

  // Sky
  background("#B6CDD0");
  noStroke();

  // Setting sun
  let sunY = map(time, 0, duration, 65, 225);

  fill("#F5D09A");
  ellipse(300, sunY, 80, 80);

  // Mountains
  fill("#487C92");
  triangle(0, 185, 135, 85, 290, 185);
  triangle(330, 185, 490, 100, 650, 185);

  fill("#163858");
  triangle(-70, 185, 20, 110, 170, 185);
  triangle(450, 185, 590, 120, 680, 185);

  // Sea
  fill("#629CAD");
  rect(0, 185, 600, 145);

  // Reflections
  fill("#A0C3C7");
  rect(55, 215, 115, 4);
  rect(410, 250, 145, 4);
  rect(165, 290, 95, 4);

  // Sand
  fill("#F3D09D");
  rect(0, 330, 600, 270);

  // Shoreline
  fill("#FAE8C5");
  rect(0, 330, 600, 10);

  // Towel
  fill("#FFF0D0");
  quad(90, 435, 445, 435, 510, 510, 40, 510);

  fill("#DF5943");
  quad(100, 444, 435, 444, 486, 500, 62, 500);

  // Gradual skin color change
  let skinRed = map(time, 0, duration, 242, 173);
  let skinGreen = map(time, 0, duration, 195, 101);
  let skinBlue = map(time, 0, duration, 151, 71);

  // Shadow
  fill("#BA4939");
  ellipse(285, 466, 360, 20);

  // Far arm
  stroke(skinRed, skinGreen, skinBlue);
  strokeWeight(19);
  line(399, 330, 434, 450);

  strokeWeight(13);
  line(434, 450, 451, 454);

  // Far leg
  strokeWeight(32);
  line(297, 427, 215, 365);
  line(215, 365, 133, 451);

  strokeWeight(17);
  line(133, 451, 110, 455);

  // Near leg
  strokeWeight(42);
  line(285, 435, 198, 376);

  strokeWeight(31);
  line(198, 376, 117, 461);

  strokeWeight(17);
  line(117, 461, 88, 464);

  // Hips and torso
  noStroke();
  fill(skinRed, skinGreen, skinBlue);
  ellipse(295, 425, 82, 70);
  quad(346, 320, 405, 330, 335, 433, 269, 410);
  ellipse(375, 332, 62, 50);

  // Neck
  rect(368, 292, 24, 40, 8);

  // One-piece swimsuit
  fill("#14354D");
  quad(340, 345, 392, 350, 328, 437, 273, 416);
  ellipse(299, 427, 70, 52);

  // Swimsuit straps
  stroke("#14354D");
  strokeWeight(8);
  line(340, 348, 357, 321);
  line(390, 352, 397, 326);

  // Near arm
  stroke(skinRed, skinGreen, skinBlue);
  strokeWeight(22);
  line(384, 340, 398, 398);
  line(398, 398, 404, 458);

  // Hand
  strokeWeight(14);
  line(404, 458, 426, 462);

  // Back of the head and long hair
  noStroke();
  fill("#30303A");
  ellipse(376, 278, 65, 76);
  ellipse(379, 307, 67, 65);
  ellipse(388, 335, 61, 62);
  ellipse(393, 360, 51, 53);
  ellipse(396, 381, 37, 38);

  // Hat
  fill("#EDBD53");
  ellipse(376, 253, 132, 28);

  fill("#F8D77D");
  rect(346, 209, 65, 46, 17);

  // Hat ribbon
  fill("#D88349");
  rect(346, 242, 65, 9);

  // Tanning timer keeps running
  let minutes = floor(elapsed / 60000);
  let seconds = floor(elapsed / 1000) % 60;

  noStroke();
  fill("#14354D");
  textAlign(RIGHT, TOP);

  textSize(12);
  text("TIME IN THE SUN", 580, 20);

  textSize(24);
  text(nf(minutes, 2) + ":" + nf(seconds, 2), 580, 40);
}

function mousePressed() {
  startTime = millis();
}
