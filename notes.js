widgetScripts["notes"] = (widget) => {
	var noteText = widget.querySelector(".noteText");

	widget.willHePerform = willHePerform;

	if (widget.data) {
		noteText.value = widget.data;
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
	function unsavedChangesCheck() {
		console.log("unsaved changes");
	}

	function unsavedWarningPopup() {
		console.log("unsaved warning");
	}

// ############################################################### 
	
	function willHePerform(id) {
		id = id.toLowerCase();
		switch (id) {
			case "new":
				if (unsavedChangesCheck()) {
					unsavedWarningPopup();
				}
				console.log("new note");
				updateName("Untitled", widget);
				noteText.value = "";
				break;

			case "open":
				console.log("open");
				break;

			case "save":
				break;

			case "save as":
				fileSystemSaveAs(thisPC, () => makeWidget("notes", "notes", 500, 500, 100, 100, "assets/icons/notes.png", noteText.value));
				break;

		}
	}
	function fileSystemSaveAs(fs, value) {
			while (true) {
				var dir = prompt("Where do you wanna save this file?", "c:\\");
				var fileNode = fs.parseYourMom(dir.substring(0, dir.lastIndexOf("\\")));
				if (fileNode != null) {
					break;
				}
				alert("try again!");
			}

			fileNode.addChild(dir.substring(dir.lastIndexOf("\\") + 1, dir.length), value, "assets/icons/notes.png");
		}

}

