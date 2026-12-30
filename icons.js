var iconContainer = document.getElementById("iconContainer");
const ICONSIZE = 110;
const MAXVERTICALOFFSET = 1080 - 300;
var iconDict = {};

class IconObj {
    constructor(xCoord, yCoord, icon) {
        this.xCoord = xCoord;
        this.yCoord = yCoord;
		this.icon = icon;
    }
}

desktopFolder.addCallBack(updateDesktopIcons);
recycleBin.addCallBack(binCheck);

updateDesktopIcons();

function binCheck() {
    if (recycleBin.children.length > 0) {
        recycleBin.icon = "./assets/icons/full_recycle_bin.png";
    } else {
        recycleBin.icon = "./assets/icons/empty_recycle_bin.png";
    }
    updateDesktopIcons();
}

// iconArr. if an Icon exists in iconArr, move it to that position IF the file still exists
// if the file does not exist, skip
//
// if an icon is not in icons arr, make the object
function updateDesktopIcons () {
	iconContainer.innerHTML = "";
	iconContainer.filepath = "c:\\Desktop";
	for (let node of desktopFolder.children) {
      	// make a new icon
	    let icon = document.createElement("div");
	    icon.className = "icon selectable hasContextMenu";
	    let imgElem = document.createElement("img");
	    imgElem.src = node.icon;
	    icon.appendChild(imgElem);
	   	 
	    let spanElem = document.createElement("span");
			let tempText = node.key;
			console.log(tempText);
			if (tempText.length > 18) {
				tempText = tempText.substring(0, 18) + '...';
			}
	    spanElem.innerHTML = tempText;
	    icon.appendChild(spanElem);
	    icon.style.position = "absolute";
		let slot = findEmptySlot(icon, 0, 0);
	    icon.style.left = slot[0] + "px";
	    icon.style.top = slot[1] + "px";

	    icon.ondblclick = () => {node.open()};

		icon.filepath = node.generateStrFilePath();
      	icon.contextMenu = contextMenuFactory(node);
	
		iconContainer.appendChild(icon);

      	if (node.generateStrFilePath() in iconDict) {
        	let iconInst = iconDict[node.generateStrFilePath()];
        	icon.style.left = iconInst.xCoord + "px";
        	icon.style.top = iconInst.yCoord + "px";
      	} 
		else {
          // add it to the arr
          iconDict[node.generateStrFilePath()] = new IconObj(parseInt(icon.style.left), parseInt(icon.style.top), icon)
      }
	}
	
	// This needs to be done if the file was moved via cut/paste;
	let toRemove = [];
    for (const [key, value] of Object.entries(iconDict)) {
		if (getFileFromPath(key) == null) {
			toRemove.push(key);
		}
	}
	for (let path of toRemove) {
		delete iconDict[path];
	}
}

// Source - https://stackoverflow.com/a/6593467
// Posted by fulmicoton, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-25, License - CC BY-SA 3.0
function snapToGrid(val,gridSize) {
    var snap_candidate = gridSize * Math.floor(val/gridSize);
    return snap_candidate;
}

let clickedIcon = null;
let ghostDiv = null;
let startPosX = 0;
let startPosY = 0;

document.addEventListener("mousedown", (e) => {
//    e.preventDefault();
	let icon = e.target.closest(".icon");
	clickedIcon = icon;
	if (clickedIcon) {
		e.preventDefault();	
		startPosX = e.clientX;
		startPosY = e.clientY;

		ghostDiv = clickedIcon.cloneNode(true);
		ghostDiv.classList.remove("highlighted");
		ghostDiv.style.opacity = 0.5;
		ghostDiv.style.position = "absolute";
		ghostDiv.style.setProperty("pointer-events","none");
		ghostDiv.style.setProperty("z-index", "99999999");
     	document.body.prepend(ghostDiv);
	}
});

document.addEventListener("mouseup", (e) => {
	let region = e.target.closest(".box-select-region");
	if (clickedIcon) {
		drop(e);
		elementTeleport(e, clickedIcon, clickedIcon.filepath);
		clickedIcon = null;
		ghostDiv.remove();
	}
});

document.addEventListener("mousemove", (e) => {
	if (clickedIcon) {
   		ghostDiv.style.top = (e.clientY + (clickedIcon.getBoundingClientRect().top - startPosY)) + 'px';
  	 	ghostDiv.style.left = (e.clientX + (clickedIcon.getBoundingClientRect().left - startPosX)) + 'px';
	}
});


function drop(e) {
	let region = e.target.closest(".box-select-region");
	let icon = e.target.closest(".icon");
	if (region) {
		let target = region.filepath;
		if (icon) {
			let file = getFileFromPath(icon.filepath);
			if (file.isFolder()) {
				target = icon.filepath;
			}
		}

		let file = getFileFromPath(target);
		for (let selected of selectedList) {
			if (selected.filepath != target) {
				file.adopt(getFileFromPath(selected.filepath));
			}
		}
	}
}

function elementTeleport(e, icon, filepath) {
    let clickX = snapToGrid(Math.max(Math.min(e.clientX, 1800), 0), ICONSIZE);
    let clickY = snapToGrid(Math.max(Math.min(e.clientY, 800), 0), ICONSIZE);
	for (let icon of selectedList) {
		delete iconDict[icon.filepath];	
	}
	for (let icon of selectedList) {
		if (icon.parentNode == iconContainer) {
		let relY = parseInt(icon.style.top) - startPosY;
		let relX = parseInt(icon.style.left) - startPosX;
 		icon.style.position = 'absolute';
 		let x = snapToGrid(Math.max(Math.min(e.clientX + relX + (ICONSIZE / 2), 1800), 0), ICONSIZE);
 		let y = snapToGrid(Math.max(Math.min(e.clientY + relY + (ICONSIZE / 2), 800), 0), ICONSIZE);
	
		let slot = findEmptySlot(icon, x, y);
		x = slot[0];
		y = slot[1];
	
  		icon.style.left = x + "px";
  		icon.style.top = y + "px";
  		iconDict[icon.filepath] = new IconObj(x, y, icon);
		}
	}
}

function findEmptySlot(icon, x, y) {
    for (const [key, value] of Object.entries(iconDict)) {
    	if ((x == value.xCoord) && (y == value.yCoord)) {
			if (value.icon === icon) {
				break;
			}
			if (y + ICONSIZE > 800) {
				return findEmptySlot(icon, x + ICONSIZE, 0);
			}
			else  {
				return findEmptySlot(icon, x, y + ICONSIZE);
			}
		}
	}
	return [x, y]
}
