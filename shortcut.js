let shortcutImage = new Image(11,11);
shortcutImage.src = "assets/icons/shortcuticon.png"
shortcutImage.addEventListener("load", () => {
	for (let node of games.children) {
		generateShortcut(node, desktopFolder);
	}

	for (let node of System.children) {
		generateShortcut(node, desktopFolder);
	}
});

function generateShortcut(node, folder) {
	let name = node.key;
	if (node.parent === folder) {
		name = node.key + " - Shortcut";
	}
	generateShortcutIcon(folder.addChild(name, {onOpen: (n) => openFromPath(n.data), icon: node.icon, data: node.generateStrFilePath()}));
}	

function generateShortcutIcon(node) {
	let canvas = document.createElement("canvas");
	canvas.width = 256;
	canvas.height = 256;

	let ctx = canvas.getContext("2d");
	ctx.imageSmoothingEnabled = false;
	let imageElem = new Image(canvas.width, canvas.height);
	imageElem.src = node.icon;
	imageElem.addEventListener("load", () => {
		ctx.drawImage(imageElem, 0, 0, canvas.width, canvas.height);
		const size = 70;
		ctx.drawImage(shortcutImage, 0, canvas.height - size, size, size);
		node.icon = canvas.toBlob((blob => {
			node.icon = URL.createObjectURL(blob);
		}));
	});
}
