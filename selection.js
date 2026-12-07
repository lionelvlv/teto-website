var currentlySelected = document.body;

var selectedList = []

function unselect(event) {
	if (!currentlySelected) {
		currentlySelected.classList.remove("highlighted");
		currentlySelected = document.body;
	}
	if (!selectedList.includes(event.target.closest(".selectable"))) {
		for (let x of selectedList) {
			x.classList.remove("highlighted");
		}
	}
}


document.body.addEventListener("mousedown", (event) => {
	unselect(event);	
 	// finds widget or icon. neccessary if a sub element is clicked such as text
	var x = event.target.closest(".selectable");
	if (x != null) {
		if (x.classList.contains("mustClick")) {
			x = null;
		}
		else {
			currentlySelected.classList.remove("highlighted");
			currentlySelected = x;
		}
	}
	else {
		currentlySelected.classList.remove("highlighted");
		currentlySelected = document.body;
	}
	currentlySelected.classList.add("highlighted");
});


// This all just exists for the startmenu at the moment. I need to come up with something better.
document.body.addEventListener("click", (event) => {
	var x = event.target.closest(".selectable");
	if (x != null && !event.target.closest("#startmenu")) {
		if (x.classList.contains("mustClick")) {
			currentlySelected.classList.remove("highlighted");
			currentlySelected = x;
			currentlySelected.classList.add("highlighted");
		}
	}
});
