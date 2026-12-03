class Acantilado {
  constructor(imagen) {
    this.imagen = imagen;
  }

  dibujar() {
    image(this.imagen, 0, 0, width, height);
  }
}
