window.onload = function() {
    var canvas = document.getElementById("canvas"),
        context = canvas.getContext("2d"),
        width = canvas.width = window.innerWidth,
        height = canvas.height = window.innerHeight,

        gun = {
            x: 100,
            y: height,
            angle: -Math.PI/4
        };

        cannonball = particle.create(gun.x, gun.y, 15, gun.angle, 0.2);
        cannonball.radius = 7;
        isShooting = false;
        kD = false

        psm = {
            x: 100,
            y : height -100,
            PSMwidth: -50,
            PSMheight: 0,
            counter: 0,
            rst: 0,
            sin: 0
        };

        

        Math.radians = function(degrees) {
  return degrees * Math.PI / 180;
};
 
// Converts from radians to degrees.
Math.degrees = function(radians) {
  return radians * 180 / Math.PI;
};

        draw();

        document.body.addEventListener("mousedown", onMouseDown);

        document.body.addEventListener("keydown", function(event){
            switch(event.keyCode){
                case 32:
                    
                        updatePSM();
                        kD = true;

                    
                    break;

                    default:
                    break;
            }

        
        });

        document.body.addEventListener("keyup", function(event){
            switch(event.keyCode){
                case 32:
                    if(!isShooting){
                        shoot();
                    }
                    kD = false;
                    psm.PSMheight = 0;
                    psm.sin = 0;
                    
                    break;

                    default:
                    break;
            }

        
        });

        function updatePSM(){
            psm.counter+=10;
            //console.log(psm.counter + "Counter");
            psm.sin = Math.sin(Math.radians(psm.counter));
            psm.PSMheight = utils.map(psm.sin, -1, 1, 0, 100);
            
            //requestAnimationFrame(update);
            console.log(psm.PSMheight);


        }

        function shoot() {
            cannonball.position.setX(gun.x+Math.cos(gun.angle) * 40);
            cannonball.position.setY(gun.y+Math.sin(gun.angle) * 40);
            psm.rst = utils.map(psm.PSMheight, 0, 100, 0, 15);
            cannonball.velocity.setLength(psm.rst);
            cannonball.velocity.setAngle(gun.angle);

            isShooting = true;

            console.log(isShooting);
            

        }

        

        function onMouseDown(event) {

            document.body.addEventListener("mousemove", onMouseMove);
            document.body.addEventListener("mouseup", onMouseUp);
            aimGun(event.clientX, event.clientY);
        }

        function onMouseMove(event){
            aimGun(event.clientX, event.clientY);
            }
            function onMouseUp(event) {
                document.body.removeEventListener("mousemove", onMouseMove);
                document.body.removeEventListener("mouseup", onMouseUp);
                aimGun(event.clientX, event.clientY);


            }

            function aimGun(mouseX, mouseY){

                gun.angle = utils.clamp(Math.atan2(mouseY - gun.y, mouseX - gun.x), - Math.PI / 2, -0.3);
            }


        function draw(){
             if(isShooting){
            cannonball.update();
        }

        if(cannonball.position.getY() > height){
                isShooting = false;

                
            }
           
                

            context.clearRect(0,0,width,height);

            context.beginPath();
            context.arc(gun.x, gun.y, 24, 0, Math.PI*2 , false);
            context.fill();

            context.save();
            context.translate(gun.x, gun.y);
            context.rotate(gun.angle);
            context.fillRect(0, -8, 40, 16);
            context.restore();

            context.strokeRect(50, height-200, 50, 100);



            context.fillStyle = 'red';
            context.fillRect(psm.x, psm.y, psm.PSMwidth, - psm.PSMheight);
            context.fillStyle = 'black';


            context.beginPath();
            context.arc(cannonball.position.getX(),
                cannonball.position.getY(),
                cannonball.radius,
                0,Math.PI*2, false);
            context.fill();

            requestAnimationFrame(draw);
        }


};