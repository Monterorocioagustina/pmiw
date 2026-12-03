class Piedra {
  constructor(imagen, posYInicial) {
    this.imagen = imagen;
    this.reiniciar(posYInicial);
  }

  dibujar() {
    image(
      this.imagen,
      this.posX - this.tam / 2,
      this.posY - this.tam / 2,
      this.tam,
      this.tam
    );
  }

  caer() {
    this.posY = this.posY + this.vel;
  }

  reiniciar(nuevaY) {
    this.posX = random(220, 580);
    this.posY = nuevaY;
    this.tam = random(25, 45);
    this.vel = random(3, 5);
  }

  colisionaCon(personaje) {
    return (
      personaje.posX + personaje.ancho / 2 > this.posX - this.tam / 2 &&
      personaje.posX - personaje.ancho / 2 < this.posX + this.tam / 2 &&
      personaje.posY + personaje.alto / 2 > this.posY - this.tam / 2 &&
      personaje.posY - personaje.alto / 2 < this.posY + this.tam / 2
    );
  }

  pasoPorDebajoDe(personaje) {
    return this.posY - this.tam / 2 > personaje.posY + personaje.alto / 2;
  }

  fueEsquivadaCercaDe(personaje) {
    return (
      this.posX > personaje.posX - 140 &&
      this.posX < personaje.posX + 140
    );
  }
}
