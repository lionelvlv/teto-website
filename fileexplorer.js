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
			let currFolder = document.createElement("div");
			let folderName = document.createElement("span");
			let folderIcon  = document.createElement("img");
			folderIcon.src = FOLDER_ICON;
			folderIcon.style.setProperty("width", ICONSIZE + "px");
			folderName.innerHTML = currKey;
			if (currFileNode.isFolder()) {
				currFolder.className = "folder";
				currFolder.addEventListener("click", () => { updateFileIndex(currFileNode); renderFolders(currFileNode); });
			} else {
				currFolder.className = "file";
				currFolder.addEventListener("dblclick", currValue);
			}

			currFolder.appendChild(folderIcon);
			currFolder.appendChild(folderName);
			folders.appendChild(currFolder);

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
