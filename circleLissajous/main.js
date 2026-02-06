window.onload = function() {
    var canvas = document.getElementById("canvas"),
        context = canvas.getContext("2d"),
        width = canvas.width = window.innerWidth,
        height = canvas.height = window.innerHeight;
    
    /*var centerY = height * .5,
        centerX = width * .5,
        offset = height*.4,
        baseRadius = 100,
        baseAlpha = 0.5
        speed = 0.1,
        angle = 0;
    */
    	centerX = width/2,
    	centerY = height/2,

    	Xradius = 200,
    	Yradius = 400,
    	Xangle = 0,
    	Yangle = 0,
    	Xspeed = .1,
    	Yspeed = .2,

    render();
    
    function render() {
    	context.clearRect(0,0, width, height);

          var x = centerX + Math.cos(Xangle) * Xradius;
          var y = centerY + Math.sin(Yangle) * Yradius;
        
        
        context.beginPath();
        context.arc(x, y, 50, 0, Math.PI * 2, false);
        context.fill();
        
        Xangle = Xangle + Xspeed;
        Yangle = Yangle + Yspeed;
        
        requestAnimationFrame(render);
    }
};