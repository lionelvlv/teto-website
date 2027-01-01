const STARTUPSOUND = new Audio("./assets/sounds/startupsound.mp3");
STARTUPSOUND.volume = 0.4;
document.addEventListener("click", playStartupSound);
function playStartupSound() {
	STARTUPSOUND.play();
	document.removeEventListener("click", playStartupSound);
}

var thisPC = new FileNode("c:", {});
var apps = thisPC.addChild("Apps", {});
var desktopFolder = thisPC.addChild("Desktop", {mutable: false});
var System = apps.addChild("System", {});
var games = apps.addChild("Games", {});
var recycleBin = desktopFolder.addChild("Recycle Bin", {icon: "assets/icons/empty_recycle_bin.png", mutable: false});
var pictures = desktopFolder.addChild("Pictures", {icon: "assets/icons/My Pictures.png"});
var documents = desktopFolder.addChild("Documents", {icon: "assets/icons/My Documents.png"});
System.addChild("File Explorer", {icon: "./assets/icons/explorer.png", application: "file-explorer2", data: "c:", mutable: false});
System.addChild("Paint", {icon: "assets/icons/paint.png", application: "paint", mutable: false});
System.addChild("Command Prompt", {icon: "assets/icons/terminal.png", application: "terminal", mutable: false});
System.addChild("Notes", {icon: "assets/icons/notes.png", application: "notes", data: "", mutable: false});
System.addChild("Calculator", {icon: "./assets/icons/calculator.png", application: "calculator", mutable: false});
System.addChild("Media Player", {icon: "assets/icons/mediaplayer.png", application: "player", mutable: false});
System.addChild("Internet Explorer", {icon: "./assets/icons/Internet Explorer 6.png", application: "internetexplorer", data: "https://en.wikipedia.org/wiki/Kasane_Teto", mutable: false});

desktopFolder.addChild("TetoOS FREE!!! RAM.html", {icon: "./assets/icons/HTML.png", application: "internetexplorer", data: "www.downloadram.com.wwhd9i39.ru"});
function downloadVirus() {
	desktopFolder.addChild("freeRAM.exe", {icon: "./assets/icons/exe-icon.png", onOpen : () => {
		let sickBurns = ["lmao", "actually am virus","say goodbye to computer",
						 "XD", "dumbass", "teto", "better than linux",
						 "get wrecked", "ur ugly", "ALERT", "0x314159", "owo"];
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
	}});
}
games.addChild("Pears", {icon: "assets/icons/pear.png", application: "pear-box", mutable: false});
games.addChild("TetoCraft", {icon: "assets/icons/tetocraft.png", application: "tetocraft", mutable: false});
games.addChild("Polish Cow", {icon: "assets/icons/polishcow.jpg", application: "polishcow", mutable: false});
games.addChild("Wordle", {icon: "assets/icons/wordle.png", application: "wordle", mutable: false});
games.addChild("2048", {icon: "./assets/icons/2048logo.png", application: "internetexplorer", data: "https://www.2048.org/", mutable: false});
games.addChild("Solitare", {icon: "./assets/icons/Solitaire.png", application: "internetexplorer", data: "https://98.js.org/programs/js-solitaire/", mutable: false});
games.addChild("Minesweeper", {icon: "./assets/icons/Minesweeper.png", application: "internetexplorer", data: "https://minesweeper.cool/", mutable: false});
games.addChild("Pinball", {icon: "./assets/icons/pinball.png", application: "internetexplorer", data: "https://pinball.alula.me/", mutable: false});
// games.addChild("Steam", null, "assets/icons/steamlogo.png", "steam");
// games.addChild("GTA VI", () => {createAlert("Not Implemented!")}, "./assets/icons/gtalogo.png", null);
// games.addChild("Tetris", null, "./assets/icons/tetris.png", "internetexplorer", "https://www.freetetris.org/");

documents.addChild("test.html", {icon: "./assets/icons/HTML.png", application: "internetexplorer", data: "test.html"});
pictures.addChild("pear.png", {icon: "./assets/icons/JPG.png", application: "imageviewer", data: "assets/icons/pear.png"});
pictures.addChild("pepe.png", {icon: "./assets/icons/JPG.png", application: "imageviewer", data: "assets/art/pepe.png"});
pictures.addChild("teto.gif", {icon: "./assets/icons/GIF.png", application: "imageviewer", data: "assets/kasane-teto.gif"});

desktopFolder.addChild("README.txt", {icon: "./assets/icons/notes.png", application: "notes", 
	data: "Everything on this website was made by hand, by humans, for the pure love of the game.\n\nDevelopers: Lionel Vernao, Ian Hyshiver" +
	"\n\nContent \"barrowed\":\nPepe Image, Otaku-Vs: youtu.be/WrkzTrHf2S4 0:53" +
	"\nWinXp icons: https://www.deviantart.com/marchmountain/art/Windows-XP-High-Resolution-Icon-Pack-916042853" + 
	"\nSolitare: https://98.js.org/programs/js-solitaire/" +
	"\nMinesweeper: https://minesweeper.cool/" +
	"\nPinball: https://pinball.alula.me/" +
	"\n2048: https://www.2048.org/",
	onOpen: (w) => {
		let div = document.createElement("img");
		div.style.position = "absolute";
		div.style.right = "0";
		div.style.bottom = "0";
		div.style.width = "50px";
		div.style.padding = "10px";
		div.style.setProperty("pointer-events", "none");
		div.src = "./assets/Organic.png";
		w.content.appendChild(div)
}});

