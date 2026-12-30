var desktop = document.getElementById("desktop");
const STARTUPSOUND = new Audio("./assets/sounds/startupsound.mp3");
STARTUPSOUND.volume = 0.4;
desktop.addEventListener("click", playStartupSound);

function playStartupSound() {
	STARTUPSOUND.play();
	desktop.removeEventListener("click", playStartupSound);
}

var widgetScripts = [];
var widgetHistory = []; 
var widgetTemplate = document.getElementById("widgetTemplate");

let startButton = document.getElementById("startbutton");
document.body.addEventListener("click", (event) => {
	startButton.classList.toggle("startmenuhighlighted", (event.target.closest("#startbutton") && !event.target.closest(".startMenuIcon")));
});

let previousID = "";
let pX = 0;
let pY = 0;
function makeWidget(id, name = "default", w = 200, h = 200, x = 100, y = 100, icon = "assets/icons/pear.png", findEmptySpace = true) {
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
	desktop.appendChild(widget);

	widget.style.setProperty("z-index", String(lastWidgetIndex++));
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
	
	if (findEmptySpace) {
		if(previousID == id) {
			if (pX + w / 2 > desktop.clientWidth) {
				pX = 0;
			}
			if (pY + h / 2 > desktop.clientHeight) {
				pY = 0;
			}
			widget.style.left = pX + 25 + "px";
			widget.style.top = pY + 25 + "px";
		}
	}
	previousID = id;
	pX = parseInt(widget.style.left);
	pY = parseInt(widget.style.top);
	addTask(widget);
	updateTaskBar();
	widgets.push(widget);
	return widget;
}

document.onmousemove = (e) => {
	mouseMove(e);
};

document.onmousedown = mouseDown;
document.onmouseup = mouseUp;
var mouseState = "up"; // Globally useful so it belongs here. Only used in paint.js currently. 
function mouseDown(ev) {
    mouseState = "down";
}

function mouseUp(ev) {
	if (dragData.selected) {
		let contentMask = dragData.selected.querySelector(".contentMask");
		contentMask.style.display="none";
		let desktopMark = document.getElementById("contentMask");
		desktopMark.style.display="none";
	}
	dragData.selected = null;
	document.body.style.cursor = "initial";
	mouseState = "up";
}

function updateClock() {
	// console.log("test");
	const d = new Date();
	var x = document.getElementById("clock");
	x.innerHTML = d.toLocaleString();
}
updateClock();
setInterval(updateClock, 1000);

// stupid virus shit
let getrecked = () => {
	let sickBurns = [
		"lmao",
		"actually am virus",
		"say goodbye to computer",
		"XD",
		"dumbass",
		"teto",
		"better than linux",
		"get wrecked",
		"ur ugly",
		"ALERT",
		"0x314159",
		"owo"
	];
	let x = 0;
	function Next(time) {
		createAlert(sickBurns[Math.floor(Math.random() * sickBurns.length)]); 
		x++; 
		if(x > 100) { 
			window.location="bsod.html";
		}
		setTimeout(() => Next(time * (0.9 + Math.random() * 0.1)), time);
	}
	Next(1000);
};

var thisPC = new FileNode("c:");
var apps = thisPC.addChild("Apps");
var desktopFolder = thisPC.addChild("Desktop", null, null, null, null, false);
console.log(desktopFolder.mutable);
thisPC.addChild("Users");
var System = apps.addChild("System");
var games = apps.addChild("Games");

var recycleBin = desktopFolder.addChild("Recycle Bin", null, "assets/icons/empty_recycle_bin.png", null, null, false);
var pictures = desktopFolder.addChild("Pictures", null, "assets/icons/My Pictures.png");
var documents = desktopFolder.addChild("Documents", null, "assets/icons/My Documents.png");
System.addChild("File Explorer", null, "./assets/icons/explorer.png", "file-explorer2", "c:", null, null, false);
System.addChild("Paint", null, "assets/icons/paint.png", "paint", null, null, false);
System.addChild("Command Prompt", null, "assets/icons/terminal.png", "terminal", null, null, false);
System.addChild("Notes", null, "assets/icons/notes.png", "notes", "", null, null, false);
System.addChild("Calculator", null, "./assets/icons/calculator.png", "calculator", null, null, false);
System.addChild("Media Player", null, "assets/icons/mediaplayer.png", "player", null, null, false);
System.addChild("Internet Explorer", null, "./assets/icons/Internet Explorer 6.png", "internetexplorer", "https://en.wikipedia.org/wiki/Kasane_Teto", null, false);
System.addChild("freeRAM.exe", getrecked, "./assets/icons/exe-icon.png", null, null, null, false);
// games.addChild("Steam", null, "assets/icons/steamlogo.png", "steam");
games.addChild("Pears", null, "assets/icons/pear.png", "pear-box", null, null, false);
games.addChild("TetoCraft", null, "assets/icons/tetocraft.png", "tetocraft", null, null, false);
games.addChild("Polish Cow", null, "assets/icons/polishcow.jpg", "polishcow", null, null, false);
games.addChild("Wordle", null, "assets/icons/wordle.png", "wordle", null, null, false);
games.addChild("2048", null, "./assets/icons/2048logo.png", "internetexplorer", "https://www.2048.org/", null, false);
// games.addChild("GTA VI", () => {createAlert("Not Implemented!")}, "./assets/icons/gtalogo.png", null);
games.addChild("Solitare", null, "./assets/icons/Solitaire.png", "internetexplorer", "https://98.js.org/programs/js-solitaire/", null, false);
games.addChild("Minesweeper", null, "./assets/icons/Minesweeper.png", "internetexplorer", "https://minesweeper.cool/", null, false);
// games.addChild("Tetris", null, "./assets/icons/tetris.png", "internetexplorer", "https://www.freetetris.org/");
games.addChild("Pinball", null, "./assets/icons/pinball.png", "internetexplorer", "https://pinball.alula.me/", null, false);

documents.addChild("test.html", null, "./assets/icons/HTML.png", "internetexplorer", "test.html");
pictures.addChild("pear.png", null, "./assets/icons/JPG.png", "imageviewer", "assets/icons/pear.png");
pictures.addChild("pepe.png", null, "./assets/icons/JPG.png", "imageviewer", "./assets/art/pepe.png");
pictures.addChild("teto.gif", null, "./assets/icons/GIF.png", "imageviewer", "assets/kasane-teto.gif");


let shortcutImage = new Image(11,11);
shortcutImage.src = "assets/icons/shortcuticon.png"
shortcutImage.addEventListener("load", () => {
	for (let node of games.children) {
		generateShortcut(node, desktopFolder);
	}

	for (let node of System.children) {
		generateShortcut(node, desktopFolder);
	}
});

function generateShortcut(node, folder) {
	console.log(folder);
	let name = node.key;
	if (node.parent === folder) {
		name = node.key + " - Shortcut";
	}
	generateShortcutIcon(folder.addChild(name, (n) => openFromPath(n.data), node.icon, null, node.generateStrFilePath()));
}	

function generateShortcutIcon(node) {
	let canvas = document.createElement("canvas");
	canvas.width = 256;
	canvas.height = 256;

	let ctx = canvas.getContext("2d");
	ctx.imageSmoothingEnabled = false;
	let imageElem = new Image(canvas.width, canvas.height);
	imageElem.src = node.icon;
	imageElem.addEventListener("load", () => {
		ctx.drawImage(imageElem, 0, 0, canvas.width, canvas.height);
		const size = 70;
		ctx.drawImage(shortcutImage, 0, canvas.height - size, size, size);
		node.icon = canvas.toBlob((blob => {
			node.icon = URL.createObjectURL(blob);
		}));
	});
}

let credits = "Everything on this website was made by hand, by humans, for the pure love of the game.\n\nDevelopers: Lionel Vernao, Ian Hyshiver" +
	"\n\nContent \"barrowed\":\nPepe Image, Otaku-Vs: youtu.be/WrkzTrHf2S4 0:53" +
	"\nWinXp icons: https://www.deviantart.com/marchmountain/art/Windows-XP-High-Resolution-Icon-Pack-916042853" + 
	"\nSolitare: https://98.js.org/programs/js-solitaire/" +
	"\nMinesweeper: https://minesweeper.cool/" +
	"\nPinball: https://pinball.alula.me/" +
	"\n2048: https://www.2048.org/";

function addIconToReadMe(w) {
	let div = document.createElement("img");
	div.style.position = "absolute";
	div.style.right = "0";
	div.style.bottom = "0";
	div.style.width = "50px";
	div.style.padding = "10px";
	div.style.setProperty("pointer-events", "none");
	div.src = "./assets/Organic.png";
	w.content.appendChild(div)
}
desktopFolder.addChild("README.txt", addIconToReadMe, "./assets/icons/notes.png", "notes", credits);

let startmenuleft = document.getElementById("startmenuleft");
let startmenuIcon = document.getElementById("startMenuIconTemplate");

// FIXME wtf is this line bro
// let startmenuPrograms = ["c:\\Desktop\\Notes", "c:\\Desktop\\Command Prompt", "c:\\Desktop\\Paint", "c:\\Desktop\\File Explorer", "c:\\Desktop\\Internet Explorer"]
// for (let smp of startmenuPrograms) {
// 	let node = thisPC.parseYourMom(smp);

// 	let smIcon = startmenuIcon.content.cloneNode(true).querySelector(".startMenuIcon");
// 	smIcon.querySelector(".startMenuIconImg").src = node.icon;
// 	smIcon.querySelector(".startMenuIconText").innerHTML = node.key;
// 	smIcon.onclick = () => { 
// 		startButton.classList.remove("startmenuhighlighted");
// 		node.open(); 
// 	};
// 	startmenuleft.prepend(smIcon);	
// }	

let cutFiles = []

function contextMenuFactory(node) {
	return [{ name: "Open", func: () => node.value()},
			{ name: "Cut", func: cut},
			{ name: "Rename", func: () => node.setKey(prompt("filename?"))}, 
			{ name:"Delete", func: del},
			{ name: "Create Shortcut", func: () => generateShortcut(node, desktopFolder)} ];
}
function cut() {
	cutFiles = [];
	console.log(selectedList);
	selectedList.forEach((i)=> cutFiles.push(i.filepath));
	console.log(cutFiles);
}

function del() {
	selectedListFilePath = []
	selectedList.forEach((i)=> selectedListFilePath.push(i.filepath));
	for (let x of selectedListFilePath) {
		let node = getFileFromPath(x);
		if (node) {
			recycleBin.adopt(node);
		}
	}
}

function paste(folder) {
	for (let x of cutFiles) {
		let node = getFileFromPath(x);
		if (node) {
			folder.adopt(node);
		}
			
	}
	cutFiles = [];
}

function upload(folder) {
	var input = document.createElement('input');
	input.type = 'file';
	input.onchange = async (e) => { 
		var file = e.target.files[0];
		let type = file.type.split("/")[0];
		let subtype = file.type.split("/").pop();
		let icon = "./assets/icons/HTML.png";
		let program = "internetexplorer";
	 	let data = URL.createObjectURL(file);
		if (type == "image") {
			icon = "./assets/icons/JPG.png";
			if (subtype == "gif") {
				icon = "./assets/icons/GIF.png";
			} 
			program = "imageviewer";
		}
	
		if (type == "text" && subtype == "plain") {
			program = "notes";
			data = await file.text().then();
			icon = "./assets/icons/notes.png"
		}
		folder.addChild(file.name, null, icon, program, data);
		
	}
	input.click();
}

desktop.contextMenu = [ {name: "Create Folder", func: ()=> {desktopFolder.addChild(prompt("Folder Name?"));}},
						{name: "Upload", func: ()=> {upload(desktopFolder);}}, 
						{name: "Paste", func: ()=> {paste(desktopFolder);}}];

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
			b.addEventListener("mousedown", (e) => {e.preventDefault();});
			b.innerHTML = button.name;
			contextMenu.appendChild(b);
		}
//		div.appendChild(contextMenu);
	}
    e.preventDefault();
  }, false);

document.addEventListener("click", (e) => {
	contextMenu.style.display= "none";
}); 
