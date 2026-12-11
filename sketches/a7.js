// Assignment 7 - Moving Rooms
//
// The two room pictures live in a7-images.js as data, because a browser
// refuses to hand p5 a local image file when the page is opened straight
// from the folder. room-korea.png and room-newyork.png are still in this
// folder, and are used if that file is not loaded.

let korea, newYork, player;
let scene = 0, tooHeavy = false;
const limit = 8;

const items = [
  { name: "Laptop",     icon: "💻", kg: 2, x: 354, y: 245 },
  { name: "Sketchbook", icon: "📓", kg: 1, x: 285, y: 266 },
  { name: "Photo",      icon: "🖼️", kg: 1, x: 290, y: 206 },
  { name: "Camera",     icon: "📷", kg: 2, x: 388, y: 289 },
  { name: "Plant",      icon: "🪴", kg: 3, x: 420, y: 211 },
  { name: "Books",      icon: "📚", kg: 4, x: 339, y: 173 }
];

async function setup() {
  let c = createCanvas(600, 400);
  c.parent("holder");
  korea = await loadImage(
    typeof ROOM_KOREA !== "undefined" ? ROOM_KOREA : "sketches/room-korea.png");
  newYork = await loadImage(
    typeof ROOM_NEWYORK !== "undefined" ? ROOM_NEWYORK : "sketches/room-newyork.png");
  textFont("Arial");
  textAlign(CENTER, CENTER);
  player = new Player();
}

function bagWeight() {
  let total = 0;
  for (let item of items) {
    if (item.packed) total += item.kg;
  }
  return total;
}

function draw() {
  // the pictures load after setup starts, so wait for them
  if (!korea || !newYork || !player) return;

  image(scene === 2 ? newYork : korea, 0, 0);
  let weight = bagWeight();
  noStroke();

  switch (scene) {
    case 0: {
      // Korea: choose what to bring.
      let hovered = null;
      for (let item of items) {
        if (item.packed) {
          fill("#f6db9d");
          rect(item.x - 18, item.y - 18, 36, 36, 3);
        }
        label(item.icon, item.x, item.y, 23);
        if (dist(mouseX, mouseY, item.x, item.y) < 20) hovered = item;
      }
      player.show();

      if (hovered) {
        fill("#fff6e7");
        rect(hovered.x - 65, hovered.y - 43, 130, 22, 3);
        label(hovered.name + " · " + hovered.kg + " kg",
              hovered.x, hovered.y - 32);
      }
      button(weight ? "Check my bag" : "Pick an item", 430);
      break;
    }

    case 1: {
      // Packing: check the suitcase before leaving.
      fill("#fff6e7");
      rect(164, 101, 272, 182, 3);
      label(tooHeavy ? "Too heavy!" : "My suitcase", 300, 124, 18,
            tooHeavy ? "#8d3025" : "#292524");

      let y = 152;
      for (let item of items) {
        if (item.packed) {
          label(item.icon + "  " + item.name + " · " + item.kg + " kg", 300, y);
          y += 19;
        }
      }
      button(tooHeavy ? "Repack" : "Back", 284);
      button("Depart", 430);
      break;
    }

    case 2: {
      // New York: show only the items that made the trip.
      const spots = [[310, 235], [277, 274], [321, 131],
                     [371, 277], [157, 259], [390, 300]];
      for (let i = 0; i < items.length; i++) {
        if (items[i].packed) {
          label(items[i].icon, spots[i][0], spots[i][1], 23);
        }
      }
      player.show();
      button("Start again", 430);
      break;
    }
  }

  fill("#fff6e7");
  rect(24, 352, 120, 34, 3);
  label(scene === 2 ? "New York" : weight + " / " + limit + " kg",
        84, 369, 14, weight > limit ? "#8d3025" : "#292524");
}

function label(words, x, y, size = 13, color = "#292524") {
  fill(color);
  textSize(size);
  text(words, x, y);
}

function button(words, x) {
  fill("#f6db9d");
  rect(x, 352, 140, 34, 3);
  label(words, x + 70, 369);
}

function clickedButton(x) {
  return mouseX >= x && mouseX <= x + 140 &&
         mouseY >= 352 && mouseY <= 386;
}

function mousePressed() {
  if (!player) return;

  switch (scene) {
    case 0:
      if (clickedButton(430) && bagWeight() > 0) {
        scene = 1;
      } else {
        for (let item of items) {
          if (dist(mouseX, mouseY, item.x, item.y) < 20) {
            item.packed = !item.packed;
            player.targetX = item.x - 24;
            player.targetY = item.y + 27;
            break;
          }
        }
      }
      break;

    case 1:
      if (clickedButton(284)) {
        tooHeavy = false;
        scene = 0;
      } else if (clickedButton(430)) {
        tooHeavy = bagWeight() > limit;
        if (!tooHeavy) {
          scene = 2;
          player = new Player();
        }
      }
      break;

    case 2:
      if (clickedButton(430)) {
        for (let item of items) item.packed = false;
        player = new Player();
        scene = 0;
      }
      break;
  }
}

class Player {
  constructor() {
    this.x = this.targetX = 300;
    this.y = this.targetY = 318;
  }

  show() {
    this.x = lerp(this.x, this.targetX, 0.1);
    this.y = lerp(this.y, this.targetY, 0.1);
    let x = this.x, y = this.y;

    fill("#362b29");
    ellipse(x, y - 27, 23, 33); // Long hair
    fill("#383f4d");
    rect(x - 7, y - 9, 6, 12, 1);
    rect(x + 1, y - 9, 6, 12, 1);
    fill("#f5ecda");
    rect(x - 8, y - 24, 16, 16, 3);
    fill("#e6bea0");
    ellipse(x, y - 32, 15, 17);
    fill("#362b29");
    arc(x, y - 34, 18, 17, PI, TWO_PI);
    circle(x - 3, y - 32, 2);
    circle(x + 3, y - 32, 2);
  }
}
