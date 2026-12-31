//widgetScripts["notes"] = (widget) => {
const DEFAULT = "Untitled";
let notesScript = (w) => {
	var tempnode = getFileFromPath(w.filepath); 
	var noteText = w.element.querySelector(".noteText");
	noteText.value = tempnode.data; 
	if (tempnode.key != "Notes") {
		w.title = tempnode.key;
	}
	var workingFile = w.filepath;	

	function build() {
		generateDropdown('File', ["New", "Open", "Save", "Save As"], w.element); 
		generateDropdown('Edit', ["Undo", "Cut", "Copy", "Paste", "Delete"], w.element); 
		// generateDropdown('Format', ["Word Wrap", "Font"], [wordwrapNote, fontNote], dropdownContainer); 
		// generateDropdown('View', ["Status Bar"], [noteStatusBar], dropdownContainer); 
		// generateDropdown('Help', ["Help Topics", "About Notepad"], [helpTopicsNote, aboutNote], dropdownContainer); 
	}

	w.element.willHePerform = willHePerform;
	build();

// HELPERS
	// FIXME need to incorporate hidden version number for each widget
	function unsavedChangesCheck() {
		return (w.title == DEFAULT && !emptyCheck());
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

			fileNode.addChild(filename, {icon: "assets/icons/notes.png", application: "notes", data: noteText.value});
			workingFile = dir;
			w.title = filename;
		}

	function fileSystemSave(notefileNodeToUpdate) {
			notefileNodeToUpdate.data = noteText.value;
		}

	function load() {
		var dir = prompt("what file do you want to open? specify the path", "c:\\");
		var currNode = thisPC.parseYourMom(dir);

		if (!currNode) {
			alert("file not found");
			return;
		}
		noteText.value = currNode.data;
		w.title = currNode.key;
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
				w.title = DEFAULT;
				noteText.value = "";
				workingFile = "c:/";
				break;

			case "open":
				load();
				break;

			case "save":
				if (w.title != DEFAULT) {
					let node = thisPC.parseYourMom(workingFile);
					fileSystemSave(node);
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
registerProgram("notes", notesScript, DEFAULT, "assets/icons/notes.png", 500, 300);
