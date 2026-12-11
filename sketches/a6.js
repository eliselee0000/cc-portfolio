// Assignment 6 - Saved For Later
// Each entry: [place name, region].
//
// 0: Manhattan South
// 1: Manhattan Central
// 2: Manhattan Midtown
// 3: Manhattan North
// 4: Brooklyn
// 5: Queens
// 6: New Jersey

let places = [
  ["Soothr", 1],
  ["Cloud Touch", 3],
  ["the Press Lounge", 2],
  ["Sendo", 2],
  ["St. Patrick's Cathedral", 2],
  ["Moono", 2],
  ["Rice Thief", 5],
  ["BAPDODUK New Jersey", 6],
  ["Cap’t Loui", 2],
  ["Ellen's Stardust Diner", 2],
  ["NaiSnow Tea and Bakery — Times Square", 2],
  ["NaiSnow Tea and Bakery — Grand Street", 0],
  ["ARIARI", 0],
  ["Gammeeok", 2],
  ["Tosokchon", 2],
  ["Moobongri Soondae Fort Lee", 6],
  ["Rolo’s", 5],
  ["Mimo Bar", 2],
  ["Gramercy Tavern", 1],
  ["Torrisi", 0],
  ["Mama's TOO! — West Village", 1],
  ["Lysée", 1],
  ["Oculus World Trade Center", 0],
  ["Matcha Cafe Maiko", 0],
  ["Sushi Counter", 0],
  ["Golden Sponge", 5],
  ["Ceremonia Bakeshop", 4],
  ["Gnocchi on 9th — Greenwich Avenue", 1],
  ["Gnocchi on 9th — East 9th Street", 0],
  ["Taning Lemon Tea", 5],
  ["Hancook", 2],
  ["TESO Life — St Marks Place", 0],
  ["TESO Life — Broadway", 2],
  ["ROYCE' Chocolate Bryant Park", 2],
  ["Smør Bakery", 0],
  ["SONO", 0],
  ["TTAN", 5],
  ["Chola", 2],
  ["Mikado", 1],
  ["NUBIANI — Koreatown", 2],
  ["Mahsil", 5],
  ["Appas Pizza", 1],
  ["Appa's Kimbap", 6],
  ["Yume Ga Arukara", 2],
  ["Koké", 0],
  ["Bear Donut", 2],
  ["Apollo Bagels", 0],
  ["TEO Nomad", 2],
  ["Octo Restaurant", 2],
  ["Claude Bakery West Village", 1],
  ["everydaily", 2],
  ["YGF Malatang", 1],
  ["CHLOE'S", 0],
  ["Forgione", 0],
  ["Meadow Lane", 0],
  ["American Museum of Natural History", 3],
  ["Sala Thai", 3],
  ["Matcha 116", 0],
  ["KIJITORA E14th", 0],
  ["Matchaful — Mulberry Street", 0],
  ["Matchaful — Prince Street", 0],
  ["Matchaful — Park Avenue South", 1],
  ["OFF-PEAK COFFEE", 5],
  ["Not As Bitter", 0],
  ["Maru Coffee", 4],
  ["La Cabra Bakery", 0],
  ["La Cabra", 0],
  ["Jeju Noodle Bar", 1],
  ["Boucherie Union Square", 1],
  ["Pizzazz", 1],
  ["Casa Mono", 1],
  ["Adel's Famous Halal Food", 2],
  ["Tacombi — Elizabeth Street", 0],
  ["Tacombi — Bleecker Street", 1],
  ["Tacombi — West 24th Street", 1],
  ["Tacombi — West 33rd Street", 2],
  ["Memento", 1],
  ["The Clock Coffee Shop", 2],
  ["The Parlor", 2],
  ["Nem's Japandi Bistro", 4],
  ["Somssi", 0],
  ["The Eighty Six", 1],
  ["The Commerce Inn", 1],
  ["Salt Hank’s", 1],
  ["Via Carota", 1],
  ["La Lanterna di Vittorio", 1],
  ["RHYTHM ZERO — West Village", 1],
  ["Birdland Jazz Club", 2],
  ["heytea teabar — 86th Street", 3],
  ["The Halal Guys", 1],
  ["Roll Over Kimbap", 1],
  ["Jubilee Marketplace", 0],
  ["Semm", 0],
  ["On Lab", 0],
  ["rōk Coffee and Tea — West Village", 1],
  ["Atoboy", 1],
  ["Tang Tang Spa", 2],
  ["KiKi Nail Art Studio", 2],
  ["SEOUL SALON NYC", 2],
  ["Okiboru House of Tsukemen", 0]
];

// Front colors of the seven folders.
let colors = [
  "#91aa96",
  "#b0a1ca",
  "#e3a18a",
  "#95b9cf",
  "#d2bb7c",
  "#c69baa",
  "#8fb5ae"
];

// Darker colors for the folder backs.
let backColors = [
  "#708b77",
  "#8d7da7",
  "#bf806c",
  "#7194ad",
  "#ae9559",
  "#a57888",
  "#6c938c"
];

let homes = [
  [130, 140],
  [300, 140],
  [470, 140],
  [130, 300],
  [300, 300],
  [470, 300],
  [300, 460]
];

let paper = "#d8d5cf";
let files = [];
let selectedRegion = -1;
let opening = [0, 0, 0, 0, 0, 0, 0];

function setup() {
  let c = createCanvas(600, 600);
  c.parent("holder");
  rectMode(CENTER);
  noStroke();
  frameRate(30);
  randomSeed(24);

  // Create one file for each saved place.
  for (let i = 0; i < places.length; i++) {
    let region = places[i][1];

    files.push({
      name: places[i][0],
      region: region,
      x: homes[region][0],
      y: homes[region][1],
      spreadX: random(55, 545),
      spreadY: random(65, 535)
    });
  }
}

function draw() {
  background(paper);

  // Animate the opening amount of each folder.
  for (let region = 0; region < homes.length; region++) {
    let target = 0;

    if (selectedRegion === region) {
      target = 1;
    }

    opening[region] = lerp(opening[region], target, 0.12);
  }

  // Keep the folders visible on the desktop.
  for (let region = 0; region < homes.length; region++) {
    drawFolder(region);
  }

  // Draw returning files before the selected files.
  drawFiles(false);
  drawFiles(true);
}

function drawFolder(region) {
  let x = homes[region][0];
  let y = homes[region][1];
  let amount = opening[region];

  push();
  translate(x, y);
  rectMode(CORNER);
  noStroke();

  // Small shadow.
  fill(50, 45, 40, 18);
  rect(-41, -21, 90, 60, 5);

  // Folder tab and back.
  fill(backColors[region]);
  rect(-45, -34, 34, 18, 4);
  rect(-45, -25, 90, 60, 5);

  // Papers peeking out of the folder.
  fill("#ece8e0");
  rect(-32, -23, 58, 42, 2);

  fill(colors[(region + 2) % colors.length]);
  rect(-25, -20, 58, 42, 2);

  fill("#f5f0e7");
  rect(-29, -17, 58, 42, 2);

  // Front cover lowers slightly when the folder opens.
  let top = -10 + amount * 7;

  fill(colors[region]);
  quad(
    -45, top,
     45, top,
     49, 35,
    -49, 35
  );

  // A quiet highlight along the upper edge.
  stroke(255, 255, 255, 95);
  strokeWeight(1);
  line(-41, top + 2, 41, top + 2);

  pop();
}

function drawFiles(selectedLayer) {
  for (let i = 0; i < files.length; i++) {
    let file = files[i];
    let region = file.region;
    let isSelected = region === selectedRegion;

    if (isSelected !== selectedLayer) {
      continue;
    }

    let targetX = homes[region][0];
    let targetY = homes[region][1];

    if (isSelected) {
      targetX = file.spreadX;
      targetY = file.spreadY;
    }

    // Move between the folder and the scattered position.
    file.x = lerp(file.x, targetX, 0.12);
    file.y = lerp(file.y, targetY, 0.12);

    let amount = opening[region];

    // Files disappear inside the closed folder.
    if (amount < 0.02) {
      continue;
    }

    drawFile(file, amount);
  }
}

function drawFile(file, amount) {
  let w = 38 * amount;
  let h = 49 * amount;

  push();
  translate(file.x, file.y);
  rectMode(CENTER);
  noStroke();

  // Small shadow.
  fill(50, 45, 40, 22 * amount);
  rect(2, 3, w, h, 2);

  // Colored document.
  fill(colors[file.region]);
  rect(0, 0, w, h, 2);

  // Folded upper-right corner.
  let fold = 9 * amount;

  fill("#f5f0e7");
  triangle(
    w / 2 - fold, -h / 2,
    w / 2, -h / 2 + fold,
    w / 2 - fold, -h / 2 + fold
  );

  fill(paper);
  triangle(
    w / 2 - fold, -h / 2,
    w / 2, -h / 2,
    w / 2, -h / 2 + fold
  );

  pop();
}

function mousePressed() {
  if (
    mouseX < 0 ||
    mouseX > width ||
    mouseY < 0 ||
    mouseY > height
  ) {
    return;
  }

  for (let region = 0; region < homes.length; region++) {
    let nearX = abs(mouseX - homes[region][0]) < 55;
    let nearY = abs(mouseY - homes[region][1]) < 45;

    if (nearX && nearY) {
      if (selectedRegion === region) {
        selectedRegion = -1;
      } else {
        selectedRegion = region;
      }

      return;
    }
  }

  // Click empty space to close the folders.
  selectedRegion = -1;
}
