const stars = [];
const input = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 2, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 2, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 1, 1, 0, 0, 0, 2, 0, 0, 2, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 2, 0, 1, 1, 2, 0, 2, 2, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 2, 2, 2, 1, 1, 0, 2, 3, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 2, 1, 2, 1, 3, 0, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 2, 2, 2, 3, 2, 2, 2, 2, 3, 1, 1, 0, 2, 0, 0, 2, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 1, 2, 3, 3, 2, 2, 2, 2, 2, 2, 3, 1, 1, 0, 2, 2, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 1, 2, 3, 3, 3, 2, 2, 2, 3, 3, 3, 1, 1, 0, 0, 1, 2, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 2, 2, 2, 1, 1, 2, 3, 3, 3, 2, 2, 3, 3, 3, 3, 2, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 2, 6, 6, 6, 6, 5, 3, 3, 3, 2, 5, 2, 3, 3, 3, 3, 2, 1, 0, 0, 1, 1, 0, 0, 2, 0, 0, 0,
  0, 0, 0, 2, 6, 6, 6, 5, 5, 5, 3, 3, 2, 5, 5, 3, 2, 3, 3, 2, 1, 2, 1, 1, 1, 0, 0, 2, 0, 0, 0, 0,
  0, 0, 6, 6, 6, 6, 5, 5, 5, 5, 5, 5, 6, 5, 5, 3, 3, 3, 2, 2, 1, 3, 1, 1, 2, 2, 0, 0, 0, 0, 0, 0,
  0, 6, 6, 7, 7, 6, 5, 5, 5, 6, 5, 4, 5, 5, 6, 5, 3, 2, 2, 3, 3, 3, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0,
  0, 6, 7, 7, 7, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 2, 2, 3, 3, 2, 2, 1, 2, 2, 0, 0, 0, 0, 0, 0, 0,
  0, 6, 7, 7, 6, 5, 5, 5, 5, 5, 6, 6, 5, 5, 5, 5, 3, 3, 2, 2, 1, 1, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 6, 7, 7, 6, 6, 5, 5, 5, 4, 5, 5, 6, 5, 5, 5, 5, 3, 1, 1, 1, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 6, 7, 7, 6, 6, 6, 5, 5, 4, 5, 5, 6, 5, 5, 6, 5, 3, 1, 1, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 6, 7, 5, 5, 6, 6, 5, 5, 5, 4, 4, 5, 5, 5, 5, 5, 3, 1, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 6, 7, 5, 5, 6, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 6, 7, 7, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 6, 5, 7, 7, 6, 5, 6, 6, 5, 5, 5, 6, 5, 5, 2, 5, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 6, 7, 7, 7, 6, 6, 6, 6, 5, 4, 5, 6, 5, 5, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 6, 7, 7, 7, 6, 5, 6, 5, 5, 6, 5, 5, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 6, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 6, 6, 6, 6, 6, 6, 6, 6, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
];
const starsPerFrame = 15;
const pixelSize = 5;
let pixelDrawing = false;

function animateStars() {
  const canvasContext = turtleCanvas.getContext('2d');
  canvasContext.fillStyle = 'black';
  canvasContext.fillRect(0, 0, turtleCanvas.width, turtleCanvas.height);

  for (let i = 0; i < starsPerFrame; i++) {
    createStar();
  }

  drawMeteor(input);

  if (pixelDrawing) {
    drawPixelDrawing();
  }

  for (let i = stars.length - 1; i >= 0; i--) {
    const star = stars[i];
    updateStar(star);
    drawStar(star);
  }

  requestAnimationFrame(animateStars);
}

function drawMeteor(input) {
  const canvasContext = turtleCanvas.getContext('2d');

  let y = 0;
  while (y < 32) {
    let x = 0;
    while (x < 32) {
      const pixel = input[y * 32 + x];
      switch (pixel) {
        case 1:
          canvasContext.fillStyle = 'red';
          break;
        case 2:
          canvasContext.fillStyle = 'orange';
          break;
        case 3:
          canvasContext.fillStyle = 'yellow';
          break;
        case 4:
          canvasContext.fillStyle = 'white';
          break;
        case 5:
          canvasContext.fillStyle = 'lightgray';
          break;
        case 6:
          canvasContext.fillStyle = 'gray';
          break;
        case 7:
          canvasContext.fillStyle = 'darkgray';
          break;
        default:
          canvasContext.fillStyle = 'black';
      }
      if (pixel !== 0) {
        canvasContext.fillRect((x + 10) * pixelSize, (y + 10) * pixelSize, pixelSize, pixelSize);
      }
      x++;
    }
    y++;
  }
}

function createStar() {
  const x = Math.floor(Math.random() * turtleCanvas.width);
  const y = Math.floor(Math.random() * turtleCanvas.height);
  const size = Math.random() * 3 + 1;
  const brightness = Math.random();
  const color = `rgba(${Math.floor(Math.random() * 100)}, ${Math.floor(Math.random() * 100)}, ${Math.floor(Math.random() * 155) + 100}, ${brightness})`;

  stars.push({ x, y, size, brightness, color });
}

function drawStar(star) {
  const canvasContext = turtleCanvas.getContext('2d');
  canvasContext.fillStyle = star.color;
  canvasContext.fillRect(star.x, star.y, star.size, star.size);
}

function updateStar(star) {
  star.brightness -= 0.009;
  if (star.brightness < 0) {
    const index = stars.indexOf(star);
    if (index > -1) {
      stars.splice(index, 1);
    }
  }
}

// Start the animation loop
animateStars(); 

turtle.penUp();
turtle.goTo(200, 200);
turtle.penDown();
turtle.setPenColor(255, 255, 255);
turtle.write("Hailey");


