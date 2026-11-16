let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, snowflakes = [ ];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 
  
  for(let i = 0; i < 20; i++){
    let x = rnd(-20,20);
    let z = rnd(-20,20);
    let snowflake = new Snowflake(x,z);
    snowflakes.push(snowflake);
  }

    snowflake = new Snowflake(-5,10,-1)

  loop();
})

function loop(){
  for(let snowflake of snowflakes){
    snowflake.fall();
  }
  window.requestAnimationFrame( loop );
}
