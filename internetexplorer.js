let internetExplorerScript = (w) => {

	
	let node = getFileFromPath(w.filepath);
	let iframe = w.content.querySelector(".internetexplorer-Iframe");
	let history = iframe.contentWindow.document.defaultView.history;
	let forward = w.content.querySelector(".fwd-btn-img");
	let backward = w.content.querySelector(".back-btn-img");
	let input = w.content.querySelector(".address-text");
	let favicon = w.content.querySelector(".address-bar-icon");

	let workingURL = node.data;
	let backForwardBehavior = new BackForwardBehavior(workingURL, locationChange, backward, forward);
	let addressBarBehavior = new AddressBar(workingURL, input, (url) => backForwardBehavior.rebase(url));
	locationChange(workingURL)

	function locationChange(url) {
		input.value = url;
		iframe.src = url;
		try {
			let u = new URL(url);
			favicon.src = u.protocol + "//" + u.hostname + "/favicon.ico";	
		}
		catch {
			
		}
	
		return true;
	}	
};

registerProgram("internetexplorer", internetExplorerScript, "internet explorer", "assets/icons/Internet Shortcut.png", 1000, 600);
