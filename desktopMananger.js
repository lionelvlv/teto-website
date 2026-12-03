var widgetScripts = [];
const programs = [
    { 
        name: 'pears',
        image: "assets/icons/pear.png",
        id: 'pear-box',
        width: 500,
        height: 500,
    },
    {
        name: 'player',
        image: "assets/icons/player.png",
        id: 'player', 
        width: 500,
        height: 500,
    },
    {
        name: 'paint',
        id: 'paint',
        width: 500,
        height: 500,
        image: "assets/icons/paint.png",
    },
    {
        name: 'wordle',
        id: 'wordle',
        width: 212.5,
        height: 300,
        image: "assets/icons/wordle.png", 
    },
    {
        name: 'terminal',
        id: 'terminal2',
        width: 700,
        height: 382,
        image: "assets/icons/terminal.png",
    },
    {
        name: 'Notepad',
        id: 'notes',
        width: 700,
        height: 382,
        image: "assets/icons/notes.png",
    },
    {
        name: 'tetocraft',
        id: 'tetocraft',
        width: 500,
        height: 500,
        image: "assets/icons/tetocraft.png", 
    },
    {
        name: 'File Explorer',
        id: 'file-explorer',
        width: 500,
        height: 500,
        image: "assets/icons/folder.png",
    },
    {
        name: 'polish cow',
        id: 'polishcow',
        width: 500,
        height: 500,
        image: "assets/icons/polishcow.jpg",
    },
    {
        name: 'Steam',
        id: 'steam',
        width: 500,
        height: 500,
        image: "assets/icons/steamlogo.png",
    }
]
var widgetHistory = []; 
var widgetTemplate = document.getElementById("widgetTemplate");
var desktop = document.getElementById("desktop");

function makeWidget(id, name = "default", w = 200, h = 200, x = 100, y = 100, icon = "assets/icons/pear.png", data) {
	// Grab contents of widget from <template id="$id"> and create a clone of it. 
	var contents = document.getElementById(id).content.cloneNode(true);
	// Similarly grab widget template and clone it.
	var widget = widgetTemplate.content.querySelector(".widget").cloneNode(true);
	// Puts contents inside widget. 
	widget.querySelector(".widgetBox").appendChild(contents);
	var titleElement = widget.querySelector(".widgetName");
	titleElement.previousElementSibling.src = icon;
	titleElement.innerHTML = name; 
	widget.title = name; // Used by taskbar.js
	widget.image = icon; 	
	widget.data = data;
	desktop.appendChild(widget);

	widget.style.width = w + "px";
	widget.style.height = h + "px";
	widget.style.left = x + "px";
	widget.style.top = y + "px";

	const widgetBar = widget.querySelector(".widgetBar");
	widget.addEventListener("mousedown", (event) => drag(event, widget));
	widget.addEventListener("mousemove", (event) => over(event, widget));
  // Chromium doesn't preserve the state of mouse events when the div is moved. (guess)
	// I'm using click so that buttons can be triggerd before div is moved to foreground.
	widget.addEventListener("click", (event) => click(event, widget));

	if (id in widgetScripts) {
		 widgetScripts[id](widget); // A function should be added to this for each widget.
	}

	addTask(widget);
	updateTaskBar();

	return widget;
}

document.onmousemove = (e) => {
	mouseMove(e);
	if (icon_onmousemove) {
		icon_onmousemove(e);
	}
};

document.onmousedown = mouseDown;
document.onmouseup = mouseUp;
var mouseState = "up"; // Globally useful so it belongs here. Only used in paint.js currently. 
function mouseDown(ev) {
    mouseState = "down";
}

function mouseUp(ev) {
	dragData.selected = null;
	document.body.style.cursor = "initial";
	mouseState = "up";
	if (icon_onmouseup) {
		icon_onmouseup(ev);
	}
}

function updateClock() {
	// console.log("test");
	const d = new Date();
	var x = document.getElementById("clock");
	x.innerHTML = d.toLocaleString();
}
updateClock();
setInterval(updateClock, 1000);

var thisPC = new FileNode("C:");
var apps = thisPC.addChild("Apps");
var desktopFolder = thisPC.addChild("Desktop");
thisPC.addChild("Users");
thisPC.addChild("Program Files");
apps.addChild("System");
apps.addChild("Games");

for (let program of programs) {
	desktopFolder.addChild(program.name, () => makeWidget(program.id, program.name, program.width, program.height, 100, 100, program.image), program.image);
}

let startmenuleft = document.getElementById("startmenuleft");
let startmenuIcon = document.getElementById("startMenuIconTemplate");
// FIXME wtf is this line bro
let startmenuPrograms = ["c:\\Desktop\\Notepad", "c:\\Desktop\\terminal", "c:\\Desktop\\paint", "c:\\Desktop\\File Explorer"]
for (let smp of startmenuPrograms) {
	let node = thisPC.parseYourMom(smp);

	let smIcon = startmenuIcon.content.cloneNode(true).querySelector(".startMenuIcon");
	smIcon.querySelector(".startMenuIconImg").src = node.icon;
	smIcon.querySelector(".startMenuIconText").innerHTML = node.key;
	smIcon.onclick = () => {
		unselect();
		node.value(); 
	};
	// console.log(smIcon);
	startmenuleft.prepend(smIcon);	
}	

function contextMenuFactory(node) {
	return [{ name: "Open", func: () => node.value()},
			{ name: "Rename", func: () => node.setKey(prompt("filename?"))}, 
			{ name:"Delete", func: ()=> node.parent.destoryChild(node.key) }];
}

let contextMenu = document.getElementById("contextMenu");
document.addEventListener('contextmenu', function(e) {
	let div = e.target.closest(".hasContextMenu");
	if (div) {
		contextMenu.style.display = "flex";
		contextMenu.style.top = event.pageY + "px";
		contextMenu.style.left = event.pageX + "px";
		contextMenu.innerHTML = "";

		for (let button of div.contextMenu) {
			let b = document.createElement("div");
			b.classList.add("dropdown-btn");
			b.onclick = button.func;
			b.innerHTML = button.name;
			contextMenu.appendChild(b);
		}
	}
    e.preventDefault();
  }, false);

document.addEventListener("click", (e) => {
	contextMenu.style.display= "none";
}); 
