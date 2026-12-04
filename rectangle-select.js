let ico = desktop.querySelector(".iconContainer");
ico.addEventListener("mousedown", mousedownRect);
ico.addEventListener("mousemove", dragRect);
ico.addEventListener("mouseup", mouseUpRect);

var startX;
var startY;
var newX;
var newY;
var mouseDown = false;

rect = document.createElement("div");
rect.className = "fuckingrectangle";
rect.style.position = "absolute";
rect.style.display = "none";
rect.style.setProperty("background-color", "cyan");
rect.style.opacity = 0.4;
ico.appendChild(rect);

function mousedownRect(e) {
	e.preventDefault();
	startX = e.clientX;
	startY = e.clientY;
	mouseDown = true;
}

function dragRect(e) {
	e.preventDefault();

	if (mouseDown) {
		rect.style.display = "block";
		newX = e.clientX;
		newY = e.clientY;
		var tempx = startX;
		var tempy = startY;

		if (newX < tempx) {
			let temp = newX;
			newX = tempx;
			tempx = temp;
		} 

		if (newY < tempy) {
			let temp = newY;
			newY = tempy;
			tempy = temp;
		}

		let width = (newX - tempx);
		let height = (newY - tempy);

		// console.log(width, height);

		rect.style.width = width + "px";
		rect.style.height = height + "px";
		rect.style.left = tempx + "px";
		rect.style.top = tempy + "px";

		// console.log(rect);
	}
}

function mouseUpRect(event) {
	event.preventDefault();
	rect.style.display = "none";
	mouseDown = false;
}



