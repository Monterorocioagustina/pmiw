class Juego {
  constructor(imgMarini, imgPiedra, imgAcantilado, sndJuego, sndGanaste, sndPerdiste) {
    // Recursos recibidos por parámetro (encapsulamiento)
    this.sonidoJuego = sndJuego;
    this.sonidoGanaste = sndGanaste;
    this.sonidoPerdiste = sndPerdiste;

    // Estado de pantallas: 0=Inicio, 1=Instrucciones, 2=Juego, 3=Créditos
    this.pantalla = 0;

    // Instancias de objetos
    this.acantilado = new Acantilado(imgAcantilado);
    this.personaje = new Marini(width / 2, height - 100, imgMarini);

    // Arreglo de piedras creado con ciclo for (como el ejemplo de Nave)
    this.cantPiedras = 7;
    this.piedras = [];
    for (let i = 0; i < this.cantPiedras; i++) {
      this.piedras[i] = new Piedra(imgPiedra, -i * 170);
    }

    // Botones de navegación (objetos de la clase Boton)
    this.botonJugar = new Boton("JUGAR", 300, 275, 200, 50);
    this.botonCreditos = new Boton("CRÉDITOS", 300, 345, 200, 50);
    this.botonComenzar = new Boton("COMENZAR", 300, 335, 200, 50);
    this.botonVolver = new Boton("VOLVER", 300, 345, 200, 50);
    this.botonReintentar = new Boton("REINTENTAR", 300, 275, 200, 50);
    this.botonVolverInicio = new Boton("VOLVER AL INICIO", 300, 345, 200, 50);

    // Variables de estado de la partida
    this.vidas = 3;
    this.puntos = 0;
    this.perdio = false;
    this.gano = false;
    this.tiempoFinal = 0;

    // Variables de animación
    this.brillo = 0;
    this.cambioBrillo = 3;
    this.brilloTexto = 0;
    this.oscuridad = 0;
  }

  dibujar() {
    if (this.pantalla == 0) {
      this.dibujarInicio();
    } else if (this.pantalla == 1) {
      this.dibujarInstrucciones();
    } else if (this.pantalla == 2) {
      this.dibujarPartida();
    } else if (this.pantalla == 3) {
      this.dibujarCreditos();
    }
  }

  dibujarFondoOscuro() {
    this.acantilado.dibujar();
    noStroke();
    fill(0, 0, 0, 190);
    rect(0, 0, width, height);
  }

  dibujarInicio() {
    this.dibujarFondoOscuro();
    textAlign(CENTER);
    textFont("Georgia");

    fill(210, 170, 160);
    textStyle(NORMAL);
    textSize(20);
    text("LA ISLA DEL MEDIODÍA", 400, 105);

    fill(245, 230, 220);
    textStyle(BOLD);
    textSize(43);
    text("DESAFÍO EN LAS ALTURAS", 400, 180);

    fill(220, 200, 190);
    textStyle(ITALIC);
    textSize(19);
    text("¿Logrará Marini llegar a la cima?", 400, 225);

    this.botonJugar.dibujar();
    this.botonCreditos.dibujar();
  }

  dibujarInstrucciones() {
    this.dibujarFondoOscuro();
    textAlign(CENTER);
    textFont("Georgia");
    textStyle(BOLD);
    fill(245, 230, 220);
    textSize(42);
    text("INSTRUCCIONES", 400, 85);

    textStyle(NORMAL);
    textSize(21);
    text("Ayudá a Marini a llegar a la cima.", 400, 145);
    text("Esquivá 15 rocas para ganar.", 400, 185);
    text("Tenés 3 vidas.", 400, 225);

    textSize(22);
    fill(220, 175, 165);
    text("A = IZQUIERDA      D = DERECHA", 400, 275);

    this.botonComenzar.dibujar();
  }

  dibujarCreditos() {
    this.dibujarFondoOscuro();
    textAlign(CENTER);
    textFont("Georgia");
    textStyle(BOLD);
    fill(245, 230, 220);
    textSize(48);
    text("CRÉDITOS", 400, 95);

    fill(210, 170, 160);
    textSize(23);
    text("LA ISLA DEL MEDIODÍA", 400, 155);

    fill(245, 230, 220);
    textSize(21);
    text("ALUMNAS:", 400, 215);
    textSize(24);
    text("SOFIA RAYER", 400, 255);
    text("ROCIO MONTERO", 400, 290);

    this.botonVolver.dibujar();
  }

  dibujarPartida() {
    if (this.perdio || this.gano) {
      this.dibujarFinal();
      return;
    }

    this.acantilado.dibujar();
    this.personaje.dibujar();

    for (let i = 0; i < this.piedras.length; i++) {
      this.piedras[i].dibujar();
      this.piedras[i].caer();
    }

    this.verificarColisiones();

    if (!this.perdio) {
      this.contarPuntos();
    }

    this.dibujarHUD();
  }

  dibujarHUD() {
    textAlign(LEFT);
    textFont("Georgia");
    textStyle(BOLD);
    fill(255);
    textSize(22);
    text("VIDAS:", 20, 35);

    fill(200, 50, 50);
    textSize(25);
    for (let i = 0; i < this.vidas; i++) {
      text("♥", 110 + i * 30, 35);
    }

    fill(255);
    textSize(22);
    text("PIEDRAS: " + this.puntos + "/15", 570, 35);
  }

  teclaPresionada(keyCode) {
    if (this.pantalla == 2 && !this.perdio && !this.gano) {
      this.personaje.teclaPresionada(keyCode);
    }
  }

  verificarColisiones() {
    for (let i = 0; i < this.piedras.length; i++) {
      if (this.piedras[i].colisionaCon(this.personaje)) {
        this.vidas = this.vidas - 1;
        this.piedras[i].reiniciar(-300);

        if (this.vidas <= 0) {
          this.vidas = 0;
          this.perdio = true;
          this.tiempoFinal = frameCount;
          this.detenerMusica();

          if (!this.sonidoPerdiste.isPlaying()) {
            this.sonidoPerdiste.play();
          }
        }
      }
    }
  }

  contarPuntos() {
    for (let i = 0; i < this.piedras.length; i++) {
      if (this.piedras[i].pasoPorDebajoDe(this.personaje)) {
        if (this.piedras[i].fueEsquivadaCercaDe(this.personaje)) {
          this.puntos = this.puntos + 1;
        }

        this.piedras[i].reiniciar(-300);

        if (this.puntos >= 15) {
          this.gano = true;
          this.tiempoFinal = frameCount;
          this.detenerMusica();

          if (!this.sonidoGanaste.isPlaying()) {
            this.sonidoGanaste.play();
          }
          return;
        }
      }
    }
  }

  dibujarFinal() {
    this.acantilado.dibujar();

    if (this.oscuridad < 255) {
      this.oscuridad = this.oscuridad + 2;
    }

    noStroke();
    fill(0, 0, 0, this.oscuridad);
    rect(0, 0, width, height);

    textAlign(CENTER);
    textFont("Georgia");
    textStyle(BOLD);

    this.brillo = this.brillo + this.cambioBrillo;
    if (this.brillo >= 255) {
      this.brillo = 255;
      this.cambioBrillo = -3;
    }
    if (this.brillo <= 60) {
      this.brillo = 60;
      this.cambioBrillo = 3;
    }

    textSize(85);
    if (this.perdio) {
      fill(200, 30, 30, this.brillo);
      text("PERDISTE", width / 2, 155);
    }
    if (this.gano) {
      fill(80, 200, 120, this.brillo);
      text("GANASTE", width / 2, 155);
    }

    if (frameCount > this.tiempoFinal + 60) {
      if (this.brilloTexto < 255) {
        this.brilloTexto = this.brilloTexto + 2;
      }

      fill(245, 230, 220, this.brilloTexto);
      textStyle(NORMAL);
      textSize(19);

      if (this.perdio) {
        text("Las rocas impidieron que Marini", width / 2, 210);
        text("llegara a la cima.", width / 2, 240);
      }
      if (this.gano) {
        text("Marini logró esquivar las rocas", width / 2, 210);
        text("y llegar a la cima.", width / 2, 240);
      }
    }

    if (this.perdio) {
      this.botonReintentar.texto = "REINTENTAR";
    } else if (this.gano) {
      this.botonReintentar.texto = "VOLVER A JUGAR";
    }

    this.botonReintentar.dibujar();
    this.botonVolverInicio.dibujar();
  }

  iniciarMusica() {
    if (!this.sonidoJuego.isPlaying()) {
      this.sonidoJuego.setVolume(0.35);
      this.sonidoJuego.loop();
    }
  }

  detenerMusica() {
    if (this.sonidoJuego.isPlaying()) {
      this.sonidoJuego.stop();
    }
  }

  reiniciarJuego() {
    if (this.sonidoGanaste.isPlaying()) this.sonidoGanaste.stop();
    if (this.sonidoPerdiste.isPlaying()) this.sonidoPerdiste.stop();
    this.detenerMusica();

    this.vidas = 3;
    this.puntos = 0;
    this.perdio = false;
    this.gano = false;
    this.tiempoFinal = 0;

    this.brillo = 0;
    this.cambioBrillo = 3;
    this.brilloTexto = 0;
    this.oscuridad = 0;

    this.personaje.reiniciar();

    for (let i = 0; i < this.piedras.length; i++) {
      this.piedras[i].reiniciar(-i * 170);
    }
  }

  clicMouse() {
    if (this.pantalla == 0) {
      if (this.botonJugar.fuePresionado()) {
        this.pantalla = 1;
      } else if (this.botonCreditos.fuePresionado()) {
        this.pantalla = 3;
      }
    } else if (this.pantalla == 1) {
      if (this.botonComenzar.fuePresionado()) {
        this.reiniciarJuego();
        this.iniciarMusica();
        this.pantalla = 2;
      }
    } else if (this.pantalla == 3) {
      if (this.botonVolver.fuePresionado()) {
        this.pantalla = 0;
      }
    } else if (this.pantalla == 2) {
      if (this.perdio || this.gano) {
        if (this.botonReintentar.fuePresionado()) {
          this.reiniciarJuego();
          this.iniciarMusica();
        } else if (this.botonVolverInicio.fuePresionado()) {
          this.reiniciarJuego();
          this.pantalla = 0;
        }
      }
    }
  }
}
