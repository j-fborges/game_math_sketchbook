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
        canShoot = true ;

        PSM = {
            x: 100,
            y : height -100,
            PSMwidth: 50,
            PSMheight: 0,
            Counter: 0,
            rst: 0,
        };

        lerp =  function(norm, min, max){
        return (max - min) * norm + min;
    };
    norm = function(value, min, max) {
        return (value - min) / (max -min);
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
                    if(canShoot){
                        updatePSM();
                    }
                    break;

                    default:
                    break;
            }

        
        });

        document.body.addEventListener("keyup", function(event){
            switch(event.keyCode){
                case 32:
                    if(canShoot){
                        shoot();
                    }
                    break;

                    default:
                    break;
            }

        
        });

        function updatePSM(){
            PSM.counter+=1;
            PSM.PSMheight = PSM.y - utils.map(Math.sin(Math.radians(PSM.counter)), -1, 1, 0, 100);
            draw();


        }

        function shoot() {
            cannonball.position.setX(gun.x+Math.cos(gun.angle) * 40);
            cannonball.position.setY(gun.y+Math.sin(gun.angle) * 40);
            PSM.rst = utils.map(PSM.PSMheight, 0, 100, 0, 15);
            cannonball.velocity.setLength(PSM.rst);
            cannonball.velocity.setAngle(gun.angle);

            canShoot = false;
            update();
        }

        function update(){
            cannonball.update();
            draw();

            if(cannonball.position.getY() > height){

                canShoot = true;
            }
            else {
                requestAnimationFrame(update);
            }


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
                draw();
            }


        function draw(){

            context.clearRect(0,0,width,height);

            context.beginPath();
            context.arc(gun.x, gun.y, 24, 0, Math.PI*2 , false);
            context.fill();

            context.save();
            context.translate(gun.x, gun.y);
            context.rotate(gun.angle);
            context.fillRect(0, -8, 40, 16);
            context.restore();

            context.strokeRect(50, height-200, 100, height-100);



            //context.fillStyle('red');
            context.fillRect(PSM.x, PSM.y, PSM.PSMwidth, PSM.PSMheight);


            context.beginPath();
            context.arc(cannonball.position.getX(),
                cannonball.position.getY(),
                cannonball.radius,
                0,Math.PI*2, false);
            context.fill();
        }


};