class Snowflake{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.1;
    this.obj = document.createElement("a-entity")
      let body = document.createElement("a-torus");
      body.setAttribute("position",{x:0,y:0.5 + 1.5,z:0});
      body.setAttribute("rotation",{x:100,y:0,z:0});
      body.setAttribute("radius",1.25 - 0.20);
      body.setAttribute("color","grey");
      this.obj.append(body)
      scene.append(this.obj);
      
      let body2 = document.createElement("a-sphere");
      body2.setAttribute("position",{x:0,y:0.5 + 1.5,z:0});
      body2.setAttribute("rotation",{x:100,y:0,z:0});
      body2.setAttribute("radius",1.25 - 0.20);
      body2.setAttribute("color","green");
      this.obj.append(body2)
      scene.append(this.obj);
  } 
  
  fall(){
    this.y -= this.dy;
    this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z})
    if(this.y < 0){
      this.y = rnd(10,20);
    }
  }
}