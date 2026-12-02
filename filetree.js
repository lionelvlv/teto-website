class FileNode {
    constructor(key, value=null, icon=null) {
			  this.key = key;
        this.value = value;
        this.children = [];
				this.parent = null;
				this.icon = icon || "./assets/icons/folder.png";
    }
    
		setValue(value) {
			this.value = value;
		}

		addChild(key, value=null, icon=null) { 
			var newFileNode = new FileNode(key, value, icon);
			newFileNode.parent = this;
			this.children.push(newFileNode);
		}
		
		isLeaf() {
			return this.children == [];
		}
		
		isFolder() {
			return this.value == null;
		}

		getChild(key) {
			for (let child of this.children) {
				if (child.key == key) {
					return child;
				}
			}
		}

		get(key) {
			if (this.key == key) {
				return this.value;
			}

			if (this.isLeaf()) {
				return null;
			}

			for (let child of this.children) {
				let currVar = child.get(key);
				if (currVar != null) {
					return currVar;
				}
			}
		}
		parseYourMom(str) {
			let path = str.split("\\")
			path = path.slice(1, path.length);
			if (path[path.length-1] == "" || path[path.length-1] == " ") {
				path = path.slice(0, path.length-1);
			}
			let currFileNodeParse = thisPC
			for (let i=0; i < path.length; i++ ) {
				let dir = path[i];
				currFileNodeParse = currFileNodeParse.getChild(dir);
				console.log(currFileNodeParse);
				if (currFileNodeParse == null) {
					return null
				}
			}
			return currFileNodeParse;
		}

		fileSystemSaveAs(value) {
			while (true) {
				var dir = prompt("Where do you wanna save this file?", "c:\\");

				var fileNode = this.parseYourMom(dir.substring(0, dir.lastIndexOf("\\")));

				if (fileNode != null) {
					break;
				}
				alert("try again!");
			}

			fileNode.addChild(dir.substring(dir.lastIndexOf("\\") + 1, dir.length), value);
		}
}


// DESIGN CHOICE: a folder is a FileNode with no value
// a file is a FileNode with a value
var thisPC = new FileNode("C:");
thisPC.addChild("Apps");
thisPC.addChild("Desktop");
thisPC.addChild("Users");
thisPC.addChild("Program Files");
thisPC.addChild("tetoOS", () => console.log("test"), "assets/icons/pear.png");
var apps = thisPC.getChild("Apps");
apps.addChild("System");
apps.addChild("Games");
var system = apps.getChild("System");
system.addChild("File Explorer", () => makeWidget('file-explorer', 'File Explorer', 500, 500, 0, 0), "./assets/icons/folder.png");
system.addChild("Terminal", () => makeWidget('terminal2', 'Terminal', 500, 500, 0, 0), "./assets/icons/terminal.png");
system.addChild("Notes", () => makeWidget('notes', 'Untitled', 500, 500, 0, 0), "./assets/icons/notes.png");

