class FileNode {
    constructor(key, value=null, icon=null) {
			  this.key = key;
        this.value = value;
        this.children = [];
				this.parent = null;
				this.icon = icon;
    }
    
		setValue(value) {
			this.value = value;
		}

		addChild(element, value=null) { 
			var newFileNode = new FileNode(element, value);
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

		// navigateTo(key) {
		// 	if (this.key == key) {
		// 		return this;
		// 	}

		// 	if (this.isLeaf()) {
		// 		return null;
		// 	}

		// 	for (let child of this.children) {
		// 		let currFolder = child.navigateTo(key);
		// 		if (currFolder != null || child == key) {
		// 			return child || currFolder
		// 		}
		// 	}
		// }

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
}

// DESIGN CHOICE: a folder is a FileNode with no value
// a file is a FileNode with a value
var thisPC = new FileNode("C:");
thisPC.addChild("Apps");
thisPC.addChild("Desktop");
thisPC.addChild("Users");
thisPC.addChild("Program Files");
thisPC.addChild("tetoOS", () => console.log("test"));

var apps = thisPC.getChild("Apps");
apps.addChild("System");
apps.addChild("Games");
