let internetExplorerScript = (w) => {
	let node = getFileFromPath(w.filepath);
	w.content.querySelector(".internetexplorer-Iframe").src = node.data;
}

registerProgram("internetexplorer", internetExplorerScript, "internet explorer", "assets/icons/Internet Shortcut.png", 1000, 600);
