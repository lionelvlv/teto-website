let fe2Script = (w) => {
	let workingDirectory = getFileFromPath(w.filepath).data ?? w.filepath;

	let folders = w.content.querySelector(".folders")
	var sidebar = w.content.querySelector(".sidebar");
	let addressBarText = w.content.querySelector(".address-text");
	let fileExplorerBody = w.content.querySelector(".file-explorer-body");
	let addressBarIcon = w.content.querySelector(".address-bar-icon");;

	let bckBtn = w.content.querySelector(".back-btn-img");
	let fwdBtn = w.content.querySelector(".fwd-btn-img");

	let backForwardBehavior = new BackForwardBehavior(workingDirectory, changeDirectory, bckBtn, fwdBtn);

	// TODO upBtn behavior
	// let upBtn = w.content.querySelector(".up-btn");
	// upBtn.addEventListener("click", () => { backForwardBehavior.rebase(workingDirectory.parent.generateStrFilePath());} );

	// code duplication too lazy to fix
	let noteBtn = w.content.querySelector(".noteBtn");
	let desktopBtn = w.content.querySelector(".desktopBtn");
	let desktopBtn2 = w.content.querySelector(".desktopBtn2");
	let docBtn = w.content.querySelector(".docBtn");
	let docBtn2 = w.content.querySelector(".docBtn2");
	let recycleBinBtn = w.content.querySelector(".recycleBinBtn");
	let myCompbtn = w.content.querySelector(".myCompBtn");
	let thisPCBtn = w.content.querySelector(".thisPCBtn");

	function changeDirectoryHelper(path) {
		backForwardBehavior.rebase(path)
		changeDirectory(path);
	}	
	
	noteBtn.addEventListener("click", () => {new Window('notes', 'c:\\Apps\\System\\Notes')})
	desktopBtn.addEventListener("click", () => {changeDirectoryHelper("c:\\Desktop")})
	desktopBtn2.addEventListener("click", () => {changeDirectoryHelper("c:\\Desktop")})
	docBtn.addEventListener("click", () => {changeDirectoryHelper("c:\\Desktop\\Documents")})
	docBtn2.addEventListener("click", () => {changeDirectoryHelper("c:\\Desktop\\Documents")})
	recycleBinBtn.addEventListener("click", () => {changeDirectoryHelper("c:\\Desktop\\Recycle Bin")})
	myCompbtn.addEventListener("click", () => {changeDirectoryHelper("c:")})
	thisPCBtn.addEventListener("click", () => {changeDirectoryHelper("c:")})


	addressBarText.addEventListener("change", addressBarQuery);
	w.element.willHePerform = willHePerform;
	generateDropdown("File", ["Open", "New", "Delete", "Rename", "Upload"], w.element);
	generateDropdown("Edit", ["Undo", "Cut", "Copy", "Paste"], w.element);

	changeDirectory(workingDirectory);

	function addressBarQuery() {
		let query = addressBarText.value;
		if (getFileFromPath(query) == null) {
			addressBarText.value = workingDirectory;
			return;
		}
		backForwardBehavior.rebase(query);
	}
	
	var callBack = null;
	function changeDirectory(newPath) {
		let oldNode = getFileFromPath(workingDirectory);
		if (callBack) {
			oldNode.removeCallBack(callBack);
		}
		let node = getFileFromPath(newPath);
		if (!node) {
			createAlert("folder no longer exists");
			return false;
		}
		callBack = () => {renderDirectory(node)}; 
		node.addCallBack(callBack);
	
		workingDirectory = newPath;
		addressBarText.value = newPath;
		addressBarIcon.src = node.icon;

		if (node.key == "Recycle Bin") {
			sidebar.querySelector(".normal").style.display = "none";
			sidebar.querySelector(".bin").style.display = "block";
		} 
		else {
			sidebar.querySelector(".normal").style.display = "block";
			sidebar.querySelector(".bin").style.display = "none";
		}

		renderDirectory(node);
		return true;
	}
		
	function renderDirectory(folder) {	
		folders.innerHTML = "";
		fileExplorerBody.contextMenu = [{name: "Create Folder", func: ()=> w.element.willHePerform("new") },
										{name: "Upload", func:() => {upload(folder);}}, 
									    {name: "Paste", func: ()=> paste(folder)}];
		folders.filepath = folder.generateStrFilePath();
		for (let file of folder.children) {
			let currElem = document.createElement("div");
			let elemName = document.createElement("span");
			currElem.className = "folder selectable icon hasContextMenu";
			elemName.innerHTML = file.key;
			let elemIcon  = document.createElement("img");
			elemIcon.src = file.icon;
			currElem.appendChild(elemIcon);
			currElem.appendChild(elemName);
			folders.appendChild(currElem);

			let currFilePath = file.generateStrFilePath();
			currElem.filepath = currFilePath;
			if (file.isFolder()) {
				let func = () => { backForwardBehavior.rebase(currFilePath); };
				currElem.addEventListener("dblclick", func);
				currElem.contextMenu = contextMenuFactory(file);
				currElem.contextMenu[0].func = func;
				currElem.contextMenu[4].func = () => { generateShortcut(file, folder); };
			} else {
				let func = () => { file.open(); };
				currElem.addEventListener("dblclick", func);
				currElem.contextMenu = contextMenuFactory(file);
				currElem.contextMenu[0].func = func;
				currElem.contextMenu[4].func = () => { generateShortcut(file, folder); };
			}
		}
	}

	function willHePerform(id) {
		id = id.toLowerCase();
		let directory = getFileFromPath(workingDirectory);
		switch(id) {
			case "open":
				let dir = prompt("What did you want to open? specify the path", workingDirectory);
				if (dir == null) {
					return;
				}
				let openFileNode = getFileFromPath(dir);
				if (!openFileNode) {
					alert("no file/folder found!");
					return;
				}
				if (!openFileNode.isFolder()) {
					openFileNode.open();
				} 
				else {
					changeDirectory(dir);	
				}
				break;

			case "new":
				let folderName = prompt("Folder Name?")
				if (folderName.length <= 0) {
					createAlert("No filename specified!")
					break;
				}
				if (directory.getChild(folderName)) {
					createAlert("File name already exists!")
					break;
				}

				directory.addChild(folderName, {});
				break;

			case "delete":
				createAlert("not implemented");
				break;
	
			case "upload":
				upload(directory);
				break;

			case "rename":
				createAlert("not implemented");
				break;

			case "copy":
				createAlert("not implemented");
				break;

			case "cut":
				createAlert("not implemented");
				break;

			case "undo":
				createAlert("not implemented");
				break;

			case "paste":
				createAlert("not implemented");
				break;
		}
	}
};

function deleteAllRecycleBin() {
	for (let child of Array.from(recycleBin.children)) {
		child.suicide();
	}
}

function restoreAllRecycleBin() {
	for (let child of Array.from(recycleBin.children)) {
		desktopFolder.adopt(child);
	}
}

registerProgram("file-explorer2", fe2Script, "File Explorer", "assets/icons/folder.png", 1000, 600);
