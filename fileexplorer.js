const FOLDER_ICON = "./assets/icons/folder.png";
widgetScripts["file-explorer"] = (widget) => {
	var fileExplorerBody = widget.querySelector(".file-explorer-body");
	var actionBar = fileExplorerBody.querySelector(".action-bar");
	var addressBar = fileExplorerBody.querySelector(".address-bar");
	var main = fileExplorerBody.querySelector(".main");
	var folders = main.querySelector(".folders")
	var sidebar = main.querySelector(".sidebar");
	var footer = fileExplorerBody.querySelector(".footer");

	widget.willHePerform = willHePerform;
	
	generateDropdown("File", ["Open", "New", "Create Shortcut", "Delete", "Rename", "Properties", "Close"], widget);
	generateDropdown("Edit", ["Undo", "Cut", "Copy", "Paste", "Paste Shortcut"], widget);
	generateDropdown("View", [], widget);
	generateDropdown("Tools", [], widget);
	generateDropdown("Help", [], widget);

	function populateFolders(fileNode) {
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
				currFolder.addEventListener("click", () => populateFolders(currFileNode));
			} else {
				currFolder.className = "file";
				currFolder.addEventListener("dblclick", currValue);
			}

			currFolder.appendChild(folderIcon);
			currFolder.appendChild(folderName);
			folders.appendChild(currFolder);

			}
		updateAddressBar(fileNode);
		updateBackBtn(fileNode);
}

	populateFolders(thisPC);

	function updateBackBtn(fileNode) {
		if (fileNode.parent != null) {
			let check = actionBar.querySelector(".prev-btn");
			if (check != null) {
				check.remove();
			}
			let goback = document.createElement("button");
			goback.innerHTML = "go back";
			goback.className = "prev-btn";
			goback.addEventListener("click", () => prev(fileNode, goback));
			actionBar.appendChild(goback);
		}
	}
	function prev(fileNode, btn) {
		parent = fileNode.parent;
		populateFolders(parent);
		btn.removeEventListener("click", () => prev(fileNode, btn));
		btn.remove();
	}

	function updateAddressBar(fileNode) {
		let string = fileNode.key;
		let temp = fileNode.parent;
		while (temp) {
			console.log(temp.key, temp.parent);
			string = temp.key + "\\" + string;
			temp = temp.parent;
		}
		addressBar.innerHTML = string.toLowerCase();
	}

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
