var selectedList = []

function unselect() {
	for (let x of selectedList) {
		x.classList.remove("highlighted");
	}
	selectedList = [];
}

function select(icon) {
	selectedList.push(icon);
	icon.classList.add("highlighted");
}

var startX;
var startY;
let rect = document.body.querySelector(".fuckingrectangle");
let activeRegion = null;
document.addEventListener("mousedown", (e) => {
	let region = e.target.closest(".box-select-region");
	if (e.target.closest(".icon")) {
		var icon = e.target.closest(".icon");
		if (!selectedList.includes(icon)) { // do nothing if already selected
			unselect();
			select(icon);
		}
	}
	else if (region) {
		activeRegion = region;
		activeRegion.appendChild(rect);
		unselect();
		let arRect = activeRegion.getBoundingClientRect()
		startX = e.clientX - arRect.left;
		startY = e.clientY - arRect.top;
	}
	else if (!e.target.closest("#contextMenu")) {
		console.log(e.target.id);
		unselect();
	}
});

document.addEventListener("mouseup", (event) => {
	rect.style.display = "none";
	activeRegion = null;
});

document.addEventListener("mousemove", (e) => {
	if (activeRegion) {
		rect.style.display = "block";
		let arRect = activeRegion.getBoundingClientRect()
		var newX = e.clientX - arRect.left;
		var newY = e.clientY - arRect.top;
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
});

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

// Updates selectedList to include only what is inside the rect.
function desktopSelectionCheck() {
	for (let child of activeRegion.children) {
		if (child.classList.contains("icon")) {
			if (touching(child, rect)) {
				if (!child.classList.contains("highlighted")) {
					select(child);
				}
			}
			else {
				child.classList.remove("highlighted");
				selectedList = selectedList.filter(item => item !== child);
			}	
		}
	}
}

