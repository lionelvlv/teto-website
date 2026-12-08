var selectedList = []

function unselect() {
	for (let x of selectedList) {
		x.classList.remove("highlighted");
	}
	selectedList = [];
}

document.body.addEventListener("mousedown", (event) => {
	var icon = event.target.closest(".selectable");
	if (icon) { // clicked icon
		if (!selectedList.includes(icon)) { // do nothing if already selected
			unselect(event);
			selectedList.push(icon);
			icon.classList.add("highlighted");
		}
	}
	else {
		unselect();
	}
});

let ico = desktop.querySelector(".iconContainer");
ico.addEventListener("mousedown", mousedownRect);
ico.addEventListener("mousemove", dragRect);
document.addEventListener("mouseup", mouseUpRect);

var startX;
var startY;
var newX;
var newY;
var mouseDown = false;

let rect;  
// Rect gets destroyed when icons clears iconcontainer. 
// Putting the rect elsewhere seems to be causing issues.  
function createRect() {
 	rect = document.createElement("div");
	rect.className = "fuckingrectangle";
	rect.style.position = "absolute";
	rect.style.display = "none";
	rect.style.setProperty("background-color", "cyan");
	rect.style.opacity = 0.4;
	ico.appendChild(rect);
}

function mousedownRect(e) {
	if (!document.contains(rect)) {
		createRect();		
	}
	if (e.target.closest(".selectable") != null) {
		return;
	}
	e.preventDefault();
	startX = e.clientX;
	startY = e.clientY;
	mouseDown = true;
}

function dragRect(e) {
	e.preventDefault();

	if (mouseDown) {
		console.log;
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

		rect.style.width = width + "px";
		rect.style.height = height + "px";
		rect.style.left = tempx + "px";
		rect.style.top = tempy + "px";
		desktopSelectionCheck();
	}
}

function mouseUpRect(event) {
	event.preventDefault();
	if (rect) {
		rect.style.display = "none";
	}
	mouseDown = false;
}


// Source - https://stackoverflow.com/a/58828569
// Posted by Matthias Southwick, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-06, License - CC BY-SA 4.0

function touching(div1,div2){
	let d1 = div1.getBoundingClientRect();
	let d2 = div2.getBoundingClientRect();
	let ox = Math.abs(d1.x - d2.x) < (d1.x < d2.x ? d1.width : d2.width);
	let oy = Math.abs(d1.y - d2.y) < (d1.y < d2.y ? d1.height : d2.height);
	return ox && oy;
}

function desktopSelectionCheck() {
	for (let child of iconContainer.children) {
		if (child.classList.contains("icon")) {
			if (touching(child, rect)) {
				if (!child.classList.contains("highlighted")) {
					selectedList.push(child);
					child.classList.add("highlighted");
				}
			}
			else {
				child.classList.remove("highlighted");
				selectedList = selectedList.filter(item => item !== child);
			}	
		}
	}
}

