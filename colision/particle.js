var particle = {
	position: null,
	velocity: null,
	friction: null,
	//gravity: null, ???????
	mass: 1,
	radius: 1,
	frictionVal: 1,


	create: function(x, y, speed, direction, grav){
		var obj = Object.create(this);
		obj.position = vector.create(x, y);
		obj.velocity = vector.create(0, 0);
		obj.velocity.setLength(speed);
		obj.velocity.setAngle(direction);
		obj.gravity = vector.create(0, grav || 0);
		obj.friction = vector.create(0, 0);


		return obj;
	},

		accelerate: function(accel) {
		this.velocity.addTo(accel);
	},

	update: function() {
		this.velocity.multiplyBy(this.frictionVal)
		this.velocity.addTo(this.gravity);
		this.position.addTo(this.velocity);
	},

	angleTo: function(p2) {
		return Math.atan2(p2.position.getY() - this.position.getY(), p2.position.getX() - this.position.getX());

	},

	distanceTo: function(p2) {
		var dx = p2.position.getX() - this.position.getX(),
			dy = p2.position.getY() - this.position.getY();

		return Math.sqrt(dx*dx + dy*dy);
	},

	gravitateTo: function(p2) {
		var dist = this.distanceTo(p2);

		this.gravity.setLength(p2.mass / (dist*dist));
		this.gravity.setAngle(this.angleTo(p2));

		this.velocity.addTo(this.gravity);
	},

	updateFriction: function() {
		friction.setAngle(p.velocity.getAngle());

            if(p.velocity.getLength() > friction.getLength()) {
                p.velocity.subtractFrom(friction);
            }
            else {
                p.velocity.setLength(0);
            }

	}
};