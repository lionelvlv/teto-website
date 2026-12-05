const FOLDER_ICON = "./assets/icons/folder.png";
//widgetScripts["file-explorer"] = (widget) => {
let fileExplorerScript = (w) => {

	let startFile = w.filepath;
	if (w.filepath == "c:\\Desktop\\File Explorer") {
		startFile = "c:";
	}
	let widget = w.element;
	var fileExplorerBody = widget.querySelector(".file-explorer-body");
	var actionBar = new ActionBar(w.content, changeFolders);
	var folderHistory = actionBar.histList;
	var startElem = getFileFromPath(startFile);
	var fileIndex = actionBar.histIndex;
	folderHistory.push(startElem);
	var addressBar = fileExplorerBody.querySelector(".address-bar");
	var main = fileExplorerBody.querySelector(".main");
	var folders = main.querySelector(".folders")
	var sidebar = main.querySelector(".sidebar");
	var footer = fileExplorerBody.querySelector(".footer");

	// var actionBar = fileExplorerBody.querySelector(".action-bar");
	// var backBtn = actionBar.querySelector(".back-btn"); 
	// var fwdBtn = actionBar.querySelector(".fwd-btn"); 
	// var fileIndex = 0;
	var lastSavedAddress;

	var previousCallback;	
	var previousNode;

	widget.willHePerform = willHePerform;
	
	generateDropdown("File", ["Open", "New", "Delete", "Rename"], widget);
	generateDropdown("Edit", ["Undo", "Cut", "Copy", "Paste"], widget);
	// generateDropdown("View", [], widget);
	// generateDropdown("Tools", [], widget);
	// generateDropdown("Help", [], widget);

	fileExplorerBody.contextMenu = [ {name: "Create Folder", func: ()=> folderHistory[fileIndex].addChild(prompt("Folder Name?"))} ];	
  
	addressBar.querySelector(".address-text").addEventListener("change", addressBarQuery);

	changeFolders(getFileFromPath(startFile));

	function changeFolders(fileNode) {
		if (previousNode) {
			previousNode.removeCallBack(previousCallback);
		}
		let callback = () => renderFolders(fileNode);
		fileNode.addCallBack(callback);

		previousCallback = callback;
		previousNode = fileNode;

		renderFolders(fileNode);
	}
	
	function renderFolders(fileNode) {
		if (fileNode.key == "Recycle Bin") {
			sidebar.querySelector(".normal").style.display = "none";
			sidebar.querySelector(".bin").style.display = "block";
		} else {
			sidebar.querySelector(".normal").style.display = "block";
			sidebar.querySelector(".bin").style.display = "none";
		}
		let children = fileNode.children;
		folders.innerHTML = "";
		let length = children.length;

		for (let i=0; i < length;i++) {
			let currFileNode = children[i];
			let currKey = currFileNode.key;
			let currValue = currFileNode.value;
			let currElem = document.createElement("div");
			let elemName = document.createElement("span");
			let elemIcon  = document.createElement("img");
			elemName.innerHTML = currKey;
			elemIcon.src = currFileNode.icon;
			if (currFileNode.isFolder()) {
				currElem.className = "folder selectable icon hasContextMenu";
				let changeFileFunction =  () => { actionBar.updateHistIndex(currFileNode); changeFolders(currFileNode); };
				currElem.addEventListener("dblclick", changeFileFunction);
				currElem.contextMenu = contextMenuFactory(currFileNode);
				currElem.contextMenu[0].func = changeFileFunction;
			} else {
				currElem.className = "file selectable icon hasContextMenu";
				currElem.addEventListener("dblclick", () => {currFileNode.open()});
				currElem.contextMenu = contextMenuFactory(currFileNode);
			}
			currElem.appendChild(elemIcon);
			currElem.appendChild(elemName);
			folders.appendChild(currElem);

			}
		updateAddressBar(fileNode);
}

	//function updateFileIndex(fileNode, btnPress=false, btn=null) {
	//	if (!btnPress) { 
	//		folderHistory = folderHistory.slice(0, fileIndex + 1);
	//		folderHistory.push(fileNode);
	//		fileIndex++;
	//	// backward
	//	} else if (btnPress && btn == backBtn) {
	//		fileIndex--;
	//	//forward
	//	} else if (btnPress && btn == fwdBtn) {
	//		fileIndex++;
	//	}

	//	if (fileIndex == 0) {
	//		backBtn.querySelector(".back-btn-img").classList.add("disabled");
	//	} else {
	//		backBtn.querySelector(".back-btn-img").classList.remove("disabled");
	//	}
	//	if (fileIndex == folderHistory.length - 1) {
	//		fwdBtn.querySelector(".fwd-btn-img").classList.add("disabled");
	//	} else {
	//		fwdBtn.querySelector(".fwd-btn-img").classList.remove("disabled");
	//	}
	//}

	//backBtn.addEventListener("click", () => backButton());
	//function backButton() {
	//	if (folderHistory.length <= 0 || fileIndex == 0) {
	//		return;
	//	}
	//	updateFileIndex(null, true, backBtn);
	//	let currfileNode = folderHistory[fileIndex];
	//	changeFolders(currfileNode);
	//}

	//fwdBtn.addEventListener("click", fwdButton);
	//function fwdButton() {
	//	if (folderHistory.length <= 0 || (fileIndex == folderHistory.length - 1)) {
	//		return;
	//	}
	//	updateFileIndex(null, true, fwdBtn);
	//	let currfileNode = folderHistory[fileIndex];
	//	changeFolders(currfileNode);
	//}
	function updateAddressBar(fileNode) {
		let string = fileNode.key;
		let temp = fileNode.parent;
		while (temp) {
			string = temp.key + "\\" + string;
			temp = temp.parent;
		}
		lastSavedAddress = string;
		addressBar.querySelector(".address-text").value = string;
		addressBar.querySelector(".address-bar-icon").src = fileNode.icon;
	}

	function addressBarQuery() {
		let query = addressBar.querySelector(".address-text").value;
		let node = thisPC.parseYourMom(query);
		if (node == null) {
			console.log("bad");
			addressBar.querySelector(".address-text").value = lastSavedAddress;
			return;
		}
		updateFileIndex(node);
		changeFolders(node);
	}
// for dropdowns
	function willHePerform(id) {
		id = id.toLowerCase();
		switch(id) {
			case "open":
				let dir = prompt("What did you want to open? specify the path", "c:\\");
				if (dir == null) {
					return;
				}
				let openFileNode = thisPC.parseYourMom(dir);
				if (!openFileNode) {
					alert("no file found!");
					return;
				}
				if (!openFileNode.isFolder()) {
					// new Window(openFileNode.application, dir);
					openFileNode.open();
				} else {
					updateFileIndex(openFileNode);
					renderFolders(openFileNode);
				}
				break;

			case "new":
				folderHistory[fileIndex].addChild(prompt("Folder Name?"))
				break;

			case "delete":
				createAlert("not implemented");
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

}

function deleteAll() {
	let temp = Array.from(recycleBin.children);
	for (let child of temp) {
		child.suicide();
	}
}

function restoreAll() {
	let temp = Array.from(recycleBin.children);
	for (let child of temp) {
		desktopFolder.adopt(child);
	}
}
registerProgram("file-explorer", fileExplorerScript, "file explorer", "assets/icons/folder.png", 1000, 600);
