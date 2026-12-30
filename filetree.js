// DESIGN CHOICE: a folder is a FileNode with no value
// a file is a FileNode with a value
class FileNode {
    constructor(name, {onOpen=null, icon=null, application, data, mutable = true}) {
		this.key = name;
		this.value = onOpen;
		this.application = application;
		this.data = data;
		this.children = [];
		this.parent = null;
		this._icon = icon ?? "./assets/icons/folder.png";
		this.mutable = mutable;
		this.callbacks = [];
    }
	set icon(path) {
		this._icon = path;
		this.parent.envokeCallBacks();
	}
	
	get icon() {
		return this._icon;
	}
	
	open() {
		if (this.isFolder()) {
			return new Window("file-explorer2", this.generateStrFilePath());
		}
		else {
			if (this.application) {
				let w = new Window(this.application, this.generateStrFilePath());
				if (this.value) {
					this.value(w);
				}
				return w;
			}
			else if (this.value) {
				this.value(this);
				return true;
			}
			return false;
		}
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
		if (!this.mutable) {
			return;
		}
		this.key = key;
		this.parent.envokeCallBacks();
	}
	setValue(value) {
		if (!this.mutable) {
			return;
		}
		this.value = value;
		this.parent.envokeCallBacks();
	}

	suicide() {
		if (!this.mutable) {
			return;
		}
		this.parent.destoryChild(this.key);
	}

	adopt(child) {
		if (!child.mutable) {
			return;
		}
		let parent = child.parent;
		if (parent == this) {
			return;
		}
		parent.children.splice(parent.children.indexOf(child), 1);
		this.children.push(child);
		child.parent = this;
		this.envokeCallBacks();
		parent.envokeCallBacks();
	}

	destoryChild(key) {
		let child = this.getChild(key);
		if (!child) {
			return false;
		}
		if (!child.mutable) {
			return false;
		}	
		let parent = child.parent;
		parent.children.splice(parent.children.indexOf(child), 1);
		this.envokeCallBacks();
		return true;
	}

	addChild(name, {onOpen=null, icon=null, application, data, mutable = true}) {
		var newFileNode = new FileNode(name, {onOpen: onOpen, icon: icon, application: application, data: data, mutable: mutable});
		newFileNode.parent = this;
		this.children.push(newFileNode);
		this.envokeCallBacks();
		return newFileNode;
	}
	
	generateStrFilePath() {
		let temp = this.parent;
		let path = this.key;
		while (temp && temp.key) {
			path = temp.key + '\\' + path;
			temp = temp.parent;
		}
		return path;
	}

	isLeaf() {
		return this.children == [];
	}
	
	isFolder() {
		return this.value == null && this.application == null;
	}

	/**
	 * Returns node including grandchildren, otherwise null
	 * @memberof fileNode
	 * @name getDescendant
	 * @function
	 * @param {FileNode} inputArg
	 * @returns {FileNode || null}
	*/
	getDescendant(key) {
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
		return null;
	}

	/**
	 * Returns a child node only accounting for direct children
	 * @memberof fileNode
	 * @name getChild
	 * @function
	 * @param {key} inputArg
	 * @returns {FileNode || null}
	*/
	getChild(key) {
		for (let child of this.children) {
			if (child.key == key) {
				return child;
			}
		}
		return null;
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
		// FIXME this is stupid why the fuck is it like this
		if (path[0] != "c:") {
			return null;
		}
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


function getFileFromPath(str) {
	return thisPC.parseYourMom(str);
}

function openFromPath(path) {
	let file = getFileFromPath(path);
	if (file) {
		file.open();
	}
}
