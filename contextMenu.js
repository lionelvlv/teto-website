desktop.contextMenu = [{name: "Create Folder", func: ()=> {desktopFolder.addChild(prompt("Folder Name?"), {});}},
						{name: "Upload", func: ()=> {upload(desktopFolder);}}, 
						{name: "Paste", func: ()=> {paste(desktopFolder);}}];

function contextMenuFactory(node) {
	return [{ name: "Open", func: () => node.value()},
			{ name: "Cut", func: cut},
			{ name: "Rename", func: () => node.setKey(prompt("filename?"))}, 
			{ name:"Delete", func: del},
			{ name: "Create Shortcut", func: () => generateShortcut(node, desktopFolder)} ];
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
			b.addEventListener("mousedown", (e) => {e.preventDefault();});
			b.innerHTML = button.name;
			contextMenu.appendChild(b);
		}
	}
    e.preventDefault();
  }, false);

document.addEventListener("click", (e) => {
	contextMenu.style.display = "none";
});
 
let cutFiles = []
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
		folder.addChild(file.name, {icon: icon, application: program, data: data});
		
	}
	input.click();
}

