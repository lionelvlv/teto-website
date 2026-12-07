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

	addressBarText.addEventListener("change", addressBarQuery);
	w.element.willHePerform = willHePerform;
	fileExplorerBody.contextMenu = [ {name: "Create Folder", func: ()=> w.element.willHePerform("new") } ];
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
			if (file.isFolder()) {
				let func = () => { backForwardBehavior.rebase(currFilePath); };
				currElem.addEventListener("dblclick", func);
				currElem.contextMenu = contextMenuFactory(file);
				currElem.contextMenu[0].func = func;
			} else {
				let func = () => { 
					if (file.application) {
						file.open(); 	
					}
					if (file.value) {
						file.value();
					}
				};
				currElem.addEventListener("dblclick", func);
				currElem.contextMenu = contextMenuFactory(file);
				currElem.contextMenu[0].func = func;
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
				directory.addChild(prompt("Folder Name?"));
				break;

			case "delete":
				createAlert("not implemented");
				break;
	
			case "upload":
				var input = document.createElement('input');
				input.type = 'file';
				input.onchange = e => { 
					var file = e.target.files[0]; 
					directory.addChild(file.name, null, "./assets/icons/HTML.png", "internetexplorer", URL.createObjectURL(file));
				}
				input.click();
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

class BackForwardBehavior {
	constructor(initLocator, locationChange, bckBtn, fwdBtn) {
		this.locationChange = locationChange;

		this.history = [initLocator];
		this.index = 0;

		this.bckBtn = bckBtn;
		this.fwdBtn = fwdBtn;
		bckBtn.addEventListener("click", () => this.bckBtnPress());
		fwdBtn.addEventListener("click", () => this.fwdBtnPress());
		this.updateButtons();
	}

	rebase(newLocator) {
		this.index++;
		if (this.index == this.history.length) {
			this.history.push(newLocator);
		}
		else if (this.history[this.index] != newLocator) {
			this.history = this.history.slice(0, this.index);
			this.history.push(newLocator);
		}
		this.locationChange(this.history[this.index]);
		this.updateButtons();
	}
		
	updateButtons() {
		this.fwdBtn.classList.toggle("disabled", this.index == this.history.length - 1);
		this.bckBtn.classList.toggle("disabled", this.index == 0);
	}

	fwdBtnPress() {
		if (this.index != this.history.length - 1) {
			this.index++;	
			if (!this.locationChange(this.history[this.index])) {
				this.index--;
			}
		}
		this.updateButtons();
	}

	bckBtnPress() {
		if (this.index != 0) {
			this.index--;	
			if (!this.locationChange(this.history[this.index])) {
				this.index++;
			}
		}
		this.updateButtons();
	}
}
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
