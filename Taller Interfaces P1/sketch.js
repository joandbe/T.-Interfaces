// Array para almacenar los datos de cada proyecto
let proyectos = [
  { titulo: "P1 interfaces", desc: "Descripción del proyecto 1", imgPath: "P1 int..png" },
  { titulo: "Proyecto 2", desc: "Descripción del proyecto 2", imgPath: "https://picsum.photos/id/20/300/200" },
  { titulo: "Proyecto 3", desc: "Descripción del proyecto 3", imgPath: "https://picsum.photos/id/30/300/200" },
  { titulo: "Proyecto 4", desc: "Descripción del proyecto 4", imgPath: "https://picsum.photos/id/40/300/200" },
  { titulo: "Proyecto 5", desc: "Descripción del proyecto 5", imgPath: "https://picsum.photos/id/50/300/200" }
];

let imagenes = [];

function preload() {
  // Cargar la imagen de cada proyecto antes de iniciar el lienzo
  for (let i = 0; i < proyectos.length; i++) {
    imagenes[i] = loadImage(proyectos[i].imgPath);
  }
}

function setup() {
  createCanvas(1000, 600);
  textFont('sans-serif');
}

function draw() {
  background(245);

  // Título principal
  textAlign(CENTER, TOP);
  fill(30);
  textSize(28);
  textStyle(BOLD);
  text("Mis Proyectos", width / 2, 30);

  // Dimensiones y configuración de las tarjetas
  let cardW = 260;
  let cardH = 210;
  let marginX = 30;
  let marginY = 30;

  // Distribución en filas (3 en la primera fila, 2 en la segunda)
  let cols = 3;
  let totalWidthRow1 = cols * cardW + (cols - 1) * marginX;
  let startXRow1 = (width - totalWidthRow1) / 2;

  let totalWidthRow2 = 2 * cardW + (2 - 1) * marginX;
  let startXRow2 = (width - totalWidthRow2) / 2;

  for (let i = 0; i < proyectos.length; i++) {
    let col = i % cols;
    let row = floor(i / cols);

    // Definir posición X e Y según la fila
    let x = (row === 0) 
      ? startXRow1 + col * (cardW + marginX) 
      : startXRow2 + col * (cardW + marginX);
    
    let y = 100 + row * (cardH + marginY);

    // Comprobar si el cursor está sobre la tarjeta
    let isHover = mouseX > x && mouseX < x + cardW && mouseY > y && mouseY < y + cardH;

    // Dibujar tarjeta
    push();
    translate(x, isHover ? y - 6 : y); // Efecto de elevación al pasar el ratón

    // Sombra / Fondo de la tarjeta
    noStroke();
    fill(isHover ? 255 : 252);
    rect(0, 0, cardW, cardH, 12); // Esquinas redondeadas

    // Dibujar la imagen
    if (imagenes[i]) {
      // Ajuste de borde curvo superior para la imagen
      image(imagenes[i], 10, 10, cardW - 20, 130);
    }

    // Texto del título
    textAlign(LEFT, TOP);
    fill(20);
    textSize(16);
    textStyle(BOLD);
    text(proyectos[i].titulo, 15, 150);

    // Texto de la descripción
    fill(100);
    textSize(12);
    textStyle(NORMAL);
    text(proyectos[i].desc, 15, 175, cardW - 30, 30);

    // Borde sutil
    stroke(isHover ? color(100, 150, 255) : color(220));
    strokeWeight(isHover ? 2 : 1);
    noFill();
    rect(0, 0, cardW, cardH, 12);

    pop();
  }
}