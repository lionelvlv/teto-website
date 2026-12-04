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
			console.log(filename, dir);
			let newText = widget.querySelector(".noteText").value;
			let valuePayload = {'text': newText, 'filepath': dir};
			notefilePath = dir;
			let value =  () => {makeWidget("notes", filename, 500, 500, 100, 100, "assets/icons/notes.png", valuePayload)};
			fileNode.addChild(filename, value, "assets/icons/notes.png");
			updateName(filename, widget);
		}

	function fileSystemSave(notefileNodeToUpdate, filename) {
			console.log("save!!");
			console.log(notefileNodeToUpdate, filename);
			let newText = widget.querySelector(".noteText").value;
			let valuePayload = {'text': newText, 'filepath': notefilePath};
			let value =  () => {makeWidget("notes", filename, 500, 500, 100, 100, "assets/icons/notes.png", valuePayload)};
			notefileNodeToUpdate.setValue(value);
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
				console.log("new note");
				updateName("Untitled", widget);
				noteText.value = "";
				break;

			case "open":
				console.log("open");
				break;

			case "save":
				// this counts ANY file in the filetree with the same NAME as the same
				// FIXME: this is wrong, needs to account for dir as well
				if (notefilePath) {
					let node = thisPC.parseYourMom(notefilePath);
					console.log(notefilePath, node, "parse your mom");
					fileSystemSave(node, noteName);
				} else {
					fileSystemSaveAs(thisPC);
				}
				break;

			case "save as":
				fileSystemSaveAs(thisPC);
				break;

		}
	}

}

