window.onload = function() {
    var canvas = document.getElementById("canvas"),
        context = canvas.getContext("2d"),
        width = canvas.width = window.innerWidth,
        height = canvas.height = window.innerHeight;
    
    	 v1 = vector.create(10, 5),
    	v2 = vector.create(3, 4);

    	v1.addTo(v2);

    	console.log(v1.getX(), v1.getY())
};