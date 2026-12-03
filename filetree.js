// DESIGN CHOICE: a folder is a FileNode with no value
// a file is a FileNode with a value
class FileNode {
    constructor(key, value=null, icon=null) {
		this.key = key;
		this.value = value;
		this.children = [];
		this.parent = null;
		this.icon = icon ?? "./assets/icons/folder.png";
		
		this.callbacks = []
    }
	
	addCallBack(func) {
		this.callbacks.push(func);
	}
	removeCallBack(func) {
		this.callbacks.splice(this.callbacks.indexOf(func),1);
	}

	envokeCallBacks() {
		for (let f of this.callbacks) {
			f();
		}
	}
	setKey(key) {
		this.key = key;
		// console.log(this.key);
		this.parent.envokeCallBacks();
	}
	setValue(value) {
		this.value = value;
	}

	suicide() {
		parent.destoryChild(this.key);
	}

	destoryChild(key) {
		let child = this.getChild(key);
		if (!child) {
			return false;
		}
		let parent = child.parent;
		parent.children.splice(parent.children.indexOf(child), 1);
		this.envokeCallBacks();
		return true;
	}

	updateVal(value) {
		this.value = value;
		this.envokeCallBacks();
	}

	addChild(key, value=null, icon=null) { 
		var newFileNode = new FileNode(key, value, icon);
		newFileNode.parent = this;
		this.children.push(newFileNode);
		this.envokeCallBacks();
		return newFileNode;
	}
	
	isLeaf() {
		return this.children == [];
	}
	
	isFolder() {
		return this.value == null;
	}

	// returns node
	getChild(key) {
		if (this.key == key) {
			return this;
		}

		if (this.isLeaf()) {
			return null;
		}

		for (let child of this.children) {
			let tempchild = child.getChild(key);
			if (tempchild && tempchild.key == key) {
				return tempchild;
			}
		}
	}

	// returns value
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
//			console.log(currFileNodeParse);
			if (currFileNodeParse == null) {
				return null
			}
		}
		return currFileNodeParse;
	}

}


