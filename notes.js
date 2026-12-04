widgetScripts["notes"] = (widget) => {
	var noteText = widget.querySelector(".noteText");
	var noteName = widget.querySelector(".widgetName").innerHTML;
	const DEFAULT = "Untitled";
	var notefilePath;
	widget.willHePerform = willHePerform;


	if (widget.data) {
		let text = widget.data.text;
		let filepath = widget.data.filepath;
		notefilePath = filepath;
		noteText.value = text;
	}

	if (!notefilePath) {
		updateName(DEFAULT, widget);
		noteName = DEFAULT;
	}
	function build() {
		generateDropdown('File', ["New", "Open", "Save", "Save As"], widget); 
		generateDropdown('Edit', ["Undo", "Cut", "Copy", "Paste", "Delete"], widget); 
		// generateDropdown('Format', ["Word Wrap", "Font"], [wordwrapNote, fontNote], dropdownContainer); 
		// generateDropdown('View', ["Status Bar"], [noteStatusBar], dropdownContainer); 
		// generateDropdown('Help', ["Help Topics", "About Notepad"], [helpTopicsNote, aboutNote], dropdownContainer); 
	}

	build();

// HELPERS
	// FIXME need to incorporate hidden version number for each widget
	function unsavedChangesCheck() {
		return (noteName == DEFAULT && !emptyCheck());
	}

	function emptyCheck() {
		return (noteText.value == "")
	}

	function fileSystemSaveAs(fs) {
			while (true) {
				var dir = prompt("Where do you wanna save this file?", "c:\\");
				if (dir == null) {
					return;
				}
				var fileNode = fs.parseYourMom(dir.substring(0, dir.lastIndexOf("\\")));
				if (fileNode != null) {
					break;
				}
				alert("try again!");
			}
			let filename = dir.substring(dir.lastIndexOf("\\") + 1, dir.length);
			if (filename.substring(filename.lastIndexOf("."), filename.length) != ".txt") {
				filename += ".txt";
				dir += ".txt";
			}
			let newText = widget.querySelector(".noteText").value;
			let valuePayload = {'text': newText, 'filepath': dir};
			notefilePath = dir;
			let value =  () => {makeWidget("notes", filename, 500, 500, 100, 100, "assets/icons/notes.png", valuePayload)};
			fileNode.addChild(filename, value, "assets/icons/notes.png");
			updateName(filename, widget);
		}

	function fileSystemSave(notefileNodeToUpdate, filename) {
			let newText = widget.querySelector(".noteText").value;
			let valuePayload = {'text': newText, 'filepath': notefilePath};
			let value =  () => {makeWidget("notes", filename, 500, 500, 100, 100, "assets/icons/notes.png", valuePayload)};
			notefileNodeToUpdate.setValue(value);
		}

	function load() {
		var dir = prompt("what file do you want to open? specify the path", "c:\\");
		var currNode = thisPC.parseYourMom(dir);

		if (!currNode) {
			alert("your a bitch");
			return;
		}

		currNode.value();
		close(widget);
	}
// ############################################################### 
	
	function willHePerform(id) {
		id = id.toLowerCase();
		switch (id) {
			case "new":
				if (unsavedChangesCheck()) {
					createAlert("You have unsaved changes!");
					return;
				}
				updateName("Untitled", widget);
				noteText.value = "";
				notefilePath = undefined;
				break;

			case "open":
				load();
				break;

			case "save":
				if (notefilePath) {
					let node = thisPC.parseYourMom(notefilePath);
					fileSystemSave(node, noteName);
				} else {
					fileSystemSaveAs(thisPC);
				}
				break;

			case "save as":
				fileSystemSaveAs(thisPC);
				break;

			case "undo":
				document.execCommand("undo");
				break;

			case "cut":
				document.execCommand("cut");
				break;

			case "copy":
				document.execCommand("copy");
				break;

			case "paste":
				document.execCommand("paste");
				break;
				
			case "delete":
				document.execCommand("delete");
				break;

		}
	}

}

