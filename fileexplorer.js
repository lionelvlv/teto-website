const FOLDER_ICON = "./assets/icons/folder.png";
widgetScripts["file-explorer"] = (widget) => {
	var fileExplorerBody = widget.querySelector(".file-explorer-body");
	var actionBar = fileExplorerBody.querySelector(".action-bar");
	var addressBar = fileExplorerBody.querySelector(".address-bar");
	var main = fileExplorerBody.querySelector(".main");
	var folders = main.querySelector(".folders")
	var sidebar = main.querySelector(".sidebar");
	var footer = fileExplorerBody.querySelector(".footer");
	var folderHistory = [thisPC];
	var backBtn = actionBar.querySelector(".back-btn"); 
	var fwdBtn = actionBar.querySelector(".fwd-btn"); 
	var fileIndex = 0;

	widget.willHePerform = willHePerform;
	
	generateDropdown("File", ["Open", "New", "Create Shortcut", "Delete", "Rename", "Properties", "Close"], widget);
	generateDropdown("Edit", ["Undo", "Cut", "Copy", "Paste", "Paste Shortcut"], widget);
	generateDropdown("View", [], widget);
	generateDropdown("Tools", [], widget);
	generateDropdown("Help", [], widget);

	renderFolders(thisPC);
	function renderFolders(fileNode) {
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
			if (currFileNode.isFolder()) {
				elemIcon.src = FOLDER_ICON;
				currElem.className = "folder selectable icon";
				currElem.addEventListener("dblclick", () => { updateFileIndex(currFileNode); renderFolders(currFileNode); });
			} else {
				elemIcon.src = currFileNode.icon;
				currElem.className = "file selectable icon";
				currElem.addEventListener("dblclick", currValue);

			}

			currElem.appendChild(elemIcon);
			currElem.appendChild(elemName);
			folders.appendChild(currElem);

			}
		updateAddressBar(fileNode);
}

	function updateFileIndex(fileNode, btnPress=false, btn=null) {
		if (!btnPress) { 
			folderHistory = folderHistory.slice(0, fileIndex + 1);
			folderHistory.push(fileNode);
			fileIndex++;
		// backward
		} else if (btnPress && btn == backBtn) {
			fileIndex--;
		//forward
		} else if (btnPress && btn == fwdBtn) {
			fileIndex++;
		}

	}

	backBtn.addEventListener("click", () => backButton());
	function backButton() {
		if (folderHistory.length <= 0 || fileIndex == 0) {
			return;
		}
		updateFileIndex(null, true, backBtn);
		let currfileNode = folderHistory[fileIndex];
		renderFolders(currfileNode);
	}

	fwdBtn.addEventListener("click", fwdButton);
	function fwdButton() {
		if (folderHistory.length <= 0 || (fileIndex == folderHistory.length - 1)) {
			return;
		}
		updateFileIndex(null, true, fwdBtn);
		let currfileNode = folderHistory[fileIndex];
		renderFolders(currfileNode);
	}
	function updateAddressBar(fileNode) {
		let string = fileNode.key;
		let temp = fileNode.parent;
		while (temp) {
			string = temp.key + "\\" + string;
			temp = temp.parent;
		}
		addressBar.innerHTML = string.toLowerCase();
	}

// for dropdowns
	function willHePerform(id) {
		id = id.toLowerCase();
		switch(id) {
			case "open":
				console.log("open");
				break;
			case "new":
				console.log("new");
				break;
		}
	}

}

makeWidget('file-explorer', 'file explorer', 500, 500, 0, 0, FOLDER_ICON);
