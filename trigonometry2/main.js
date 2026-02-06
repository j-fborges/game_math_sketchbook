window.onload = function() {
    var canvas = document.getElementById("canvas"),
        context = canvas.getContext("2d"),
        width = canvas.width = window.innerWidth,
        height = canvas.height = window.innerHeight;
    
    var centerY = height * .5,
        centerX = width * .5,
        goffset = 50,
        offset = height*.4,
        aoffset = .5,
        baseRadius = 100,
        baseAlpha = 0.5
        speed = 0.1,
        angle = 0;
    
    render();
    
    function render() {
        var g = baseRadius + Math.sin(angle) * goffset;
        var y = centerY + Math.sin(angle) * offset;
        var alpha = baseAlpha + Math.sin(angle) * aoffset;
        
        context.fillStyle = "rgba(0,0,0, " + alpha + ")";
        context.clearRect(0,0, width, height);
        context.beginPath();
        context.arc(centerX, y, g, 0, Math.PI * 2, false);
        context.fill();
        
        angle = angle + speed;
        
        requestAnimationFrame(render);
    }
};