class Boton {
  constructor(texto, x, y, ancho, alto) {
    this.texto = texto;
    this.x = x;
    this.y = y;
    this.ancho = ancho;
    this.alto = alto;
  }

  dibujar() {
    stroke(190, 125, 115);
    strokeWeight(2);

    if (this.mouseEncima()) {
      fill(145, 55, 65);
    } else {
      fill(85, 30, 40);
    }

    rect(this.x, this.y, this.ancho, this.alto, 12);
    noStroke();
    fill(245, 230, 220);
    textAlign(CENTER);
    textFont("Georgia");
    textStyle(BOLD);
    textSize(19);
    text(this.texto, this.x + this.ancho / 2, this.y + this.alto / 2 + 7);
  }

  mouseEncima() {
    return (
      mouseX > this.x &&
      mouseX < this.x + this.ancho &&
      mouseY > this.y &&
      mouseY < this.y + this.alto
    );
  }

  fuePresionado() {
    return this.mouseEncima();
  }
}
