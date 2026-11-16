class Rocket{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.1;
    this.obj = document.createElement("a-entity");


    let nose = document.createElement("a-cone");
    nose.setAttribute("color","red");
    nose.setAttribute("position","0 1.5 0");
    nose.setAttribute("height","2");
    this.obj.append( nose );
    scene.append(this.obj);
  
    let body = document.createElement("a-cylinder");
    body.setAttribute("position","0 0 0");
    body.setAttribute("color","grey");
    body.setAttribute("radius","0.25");
    this.obj.append( body );
    scene.append(this.obj);
  }
 fall(){
    this.y -= this.dy;
    this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z})
    if(this.y > 0){
      this.y = rnd(10,20);
    }
 }




















}