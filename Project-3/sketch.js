// ===== Small skateboard sketch (p5.js) =====
// Sits in the top-right corner of the homepage.
// Idle: the board bobs and the wheels roll. Hover or tap it to do a kickflip.

const W = 170;
const H = 100;

const ORANGE = "#ff7a00";
const WHITE = "#ffffff";
const DARK = "#2e0505";
const RED = "#7a1010";

let wheelSpin = 0; // current wheel rotation (degrees)
let trick = 0;     // 0 = idle, otherwise trick progress from 0 to 1

function setup() {
  const c = createCanvas(W, H);
  c.parent("skateboard-sketch");
  angleMode(DEGREES);
  c.mouseOver(startTrick);
  c.mousePressed(startTrick);
}

function startTrick() {
  if (trick === 0) {
    trick = 0.001;
  }
}

function draw() {
  clear(); // transparent background so the page's black shows through

  let lift = 0;
  let tilt = 0;
  let flip = 1;

  if (trick > 0) {
    trick += 0.022;
    if (trick >= 1) {
      trick = 0;
    } else {
      lift = sin(trick * 180) * 30;   // jump up and back down
      tilt = sin(trick * 360) * -10;  // slight rock during the jump
      flip = cos(trick * 360);        // one full flip around the long axis
    }
  }

  const idleBob = trick === 0 ? sin(frameCount * 4) * 1.2 : 0;
  wheelSpin += trick > 0 ? 14 : 4;

  // Ground shadow (shrinks and fades as the board rises)
  noStroke();
  fill(255, 255, 255, 45 - lift);
  ellipse(W / 2, 82, 120 - lift * 1.5, 7);

  // The board
  push();
  translate(W / 2, 52 - lift + idleBob);
  rotate(tilt);
  scale(1, flip);
  drawBoard();
  pop();
}

function drawBoard() {
  strokeJoin(ROUND);

  // Trucks (drawn first so they sit under the deck)
  noStroke();
  fill(190);
  rect(-42, 4, 16, 5, 1);
  rect(26, 4, 16, 5, 1);

  // Wheels
  drawWheel(-34, 13);
  drawWheel(34, 13);

  // Deck with upturned nose and tail
  stroke(WHITE);
  strokeWeight(2);
  fill(ORANGE);
  beginShape();
  vertex(-74, -15);
  bezierVertex(-68, -4, -60, -2, -48, -2);
  vertex(48, -2);
  bezierVertex(60, -2, 68, -4, 74, -15);
  vertex(74, -9);
  bezierVertex(68, 2, 60, 4, 48, 4);
  vertex(-48, 4);
  bezierVertex(-60, 4, -68, 2, -74, -9);
  endShape(CLOSE);

  // Stripe down the middle of the deck
  stroke(DARK);
  strokeWeight(1.5);
  line(-44, 1, 44, 1);
}

function drawWheel(x, y) {
  push();
  translate(x, y);

  // Tire
  stroke(DARK);
  strokeWeight(2);
  fill(WHITE);
  circle(0, 0, 16);

  // Hub
  noStroke();
  fill(ORANGE);
  circle(0, 0, 6);

  // Spoke so you can see the wheel spinning
  stroke(RED);
  strokeWeight(1.5);
  line(-cos(wheelSpin) * 6, -sin(wheelSpin) * 6, cos(wheelSpin) * 6, sin(wheelSpin) * 6);

  pop();
}
