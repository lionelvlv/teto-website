class FileNode {
    constructor(key, value=null) {
			  this.key = key;
        this.value = value;
        this.children = [];
    }
    
		setValue(value) {
			this.value = value;
		}

		addChild(element, value=null) { 
			var newFileNode = new FileNode(element, value);
			this.children.push(newFileNode);
		}
		
		isLeaf() {
			return this.children == [];
		}
		
		isFolder() {
			return this.value == null;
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

}

// DESIGN CHOICE: a folder is a FileNode with no value
// a file is a FileNode with a value
var thisPC = new FileNode("C:");
thisPC.addChild("Apps");
thisPC.addChild("Desktop");
thisPC.addChild("Games");
thisPC.addChild("Users");
thisPC.addChild("Program Files");
thisPC.addChild("tetoOS", "test");
// test get
console.log(thisPC.get("tetoOS"));
