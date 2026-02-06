window.onload = function() {
    var canvas = document.getElementById("canvas"),
        context = canvas.getContext("2d"),
        width = canvas.width = window.innerWidth,
        height = canvas.height = window.innerHeight;
    

    	centerX = width/2,
    	centerY = height/2,
    	radiusX = 200,
        radiusY = 100,
    	angle = 0,
    	numObj = 20,
    	slice = Math.PI * 2 / numObj;

    	for(var i = 0 ; i < numObj; i +=1){
    		angle = i * slice;
            var x = centerX + Math.cos(angle) * radiusX;
          	var y = centerY + Math.sin(angle) * radiusY;
        	context.beginPath();
        	context.arc(x, y, i*2, 0, Math.PI * 2, false);
        	context.fill();
            context.stroke();

   		 }
};