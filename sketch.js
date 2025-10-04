// importación de librerías 

const myCanvas = document.getElementById("myCanvas");

// crear instancia de Hydra ligada a tu canvas
const hydra = new Hydra({ canvas: myCanvas });

// hacer que el canvas se ajuste al tamaño de la ventana
function resizeHydra() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  myCanvas.width = w;
  myCanvas.height = h;
  hydra.setResolution(w, h); // <- clave para que Hydra redibuje bien
}

// llamar al inicio
resizeHydra();

// volver a llamar cada vez que cambia el tamaño
window.addEventListener("resize", resizeHydra);

document.addEventListener("keydown", (e) => {
  // runSketch(e.key)
  console.log(e.key)
  // primer caso
  if(e.key == '1'){
    hy();
  }
  // segundo caso
  if(e.key == '2'){
    hy2(); 
  }
  if(e.key == 'c'){
    hush(); 
  }
  // if()
  // ejecuta algo 
})

function hy(){
  osc(1, 1, 1).out()
  // cambia de color algo
  // detona un sonido

}

function hy2(){
  noise(1, 1).out()
}



// function hy3
// function hy4.. > hy4-2


window.addEventListener("gamepadconnected", (e) => {
  console.log("Gamepad conectado:", e.gamepad)
  
  function update() {
    const gp = navigator.getGamepads()[e.gamepad.index]
    if (gp.buttons[0].value == 1) { // 0 1
      console.log("botón 0 presionado")
      hy();
    }
    if (gp.buttons[1].value == 1) {
      console.log("botón 1 presionado")
      hy2(); 
    }
    if(gp.buttons[2].value == 1){
      hush(); 
    }
    requestAnimationFrame(update) // actualización animación 
  }
  
  update()
})

// controlador midi 