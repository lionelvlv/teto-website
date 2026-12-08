var iconContainer = document.getElementsByClassName("iconContainer")[0];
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
	for (let node of desktopFolder.children) {
		// populate deskop icons
      if (node == null) {
          console.log("broken node", node);
          continue;
      }

      // make a new icon
	    let icon = document.createElement("div");
	    icon.className = "icon selectable hasContextMenu";
	    let imgElem = document.createElement("img");
	    imgElem.src = node.icon;
	    icon.appendChild(imgElem);
	   	 
      icon.contextMenu = contextMenuFactory(node);	
	    imgElem.setAttribute("draggable", true);
	    let spanElem = document.createElement("span");
	    spanElem.innerHTML = node.key;
	    icon.appendChild(spanElem);
		let slot = findEmptySlot(icon, 0, 0);
	    icon.style.top = slot[1] + "px";
	    icon.style.left = slot[0] + "px";
	    icon.ondblclick = () => {node.open()};
	    icon.style.setProperty("position", "absolute");
	    iconContainer.appendChild(icon);
      icon.addEventListener("mousedown", (event) => dragMouseDown(event, icon, node.generateStrFilePath()));
		 icon.filepath = node.generateStrFilePath();
      if (node.generateStrFilePath() in iconDict) {
          let iconInst = iconDict[node.generateStrFilePath()];
          icon.style.left = iconInst.xCoord + "px";
          icon.style.top = iconInst.yCoord + "px";
      } else {
          // add it to the arr
          iconDict[node.generateStrFilePath()] = new IconObj(parseInt(icon.style.left), parseInt(icon.style.top), icon)
      }
	}
}

// Source - https://stackoverflow.com/a/6593467
// Posted by fulmicoton, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-25, License - CC BY-SA 3.0
function snapToGrid(val,gridSize) {
    var snap_candidate = gridSize * Math.floor(val/gridSize);
    return snap_candidate;
}

icon_onmouseup = null;
icon_onmousemove = null;
let currImage = null;
let currSpan = null;
let currDiv = null;

function dragMouseDown(e, icon, filepath) {
    e.preventDefault();
    // get the mouse cursor position at startup:
   icon_onmouseup = elementTeleport;
    // call a function whenever the cursor moves:
   icon_onmousemove = elementDrag;
    // where mouse is currently is when first clicked
    let startX = e.clientX;
    let startY = e.clientY;

	let trueStartX = e.clientX;
	let trueStartY = e.clientY;
	
    function elementDrag(e) {
        if (currSpan == null) {
            let refSpan = icon.children[1];
            currSpan = document.createElement("span");
            currSpan.innerHTML = refSpan.innerHTML;
        }
        if (currImage == null) {
            let refImage = icon.children[0];
            currImage = document.createElement("img");
            currImage.src = refImage.src;
        }
        if (currDiv == null) {
            currDiv = document.createElement("div");
            currDiv.appendChild(currImage);
            currDiv.appendChild(currSpan);
            currDiv.style = "display: flex; flex-direction: column;"
            icon.appendChild(currDiv);
            currDiv.style.position = 'absolute';
            currDiv.style.opacity = 0.5;
        }
        // start pos - new current positions
        // distance between both
        let newX = startX - e.clientX;
        let newY = startY - e.clientY;

        // reset start pos for next move (where mouse is currently at)
        startX = e.clientX;
        startY = e.clientY;
        // console.log(startX, startY, newX, newY);

        // offsetTop, offsetLeft top, left pos relative to parent
        currDiv.style.top = currDiv.offsetTop - newY + 'px';
        currDiv.style.left = currDiv.offsetLeft - newX + 'px';
    }

    // onmouseup
    function elementTeleport(e) {
       e.preventDefault();
       icon_onmouseup = null;
       icon_onmousemove = null;
       if (icon && currDiv) {
           icon.removeChild(currDiv);
      	}
      	currDiv = null;
      	currImage = null;
      	currSpan = null;
		let folder;
      	 let clickX = snapToGrid(Math.max(Math.min(e.clientX, 1800), 0), ICONSIZE);
      	 let clickY = snapToGrid(Math.max(Math.min(e.clientY, 800), 0), ICONSIZE);
    	for (const [key, value] of Object.entries(iconDict)) {
			let targetIconNode = getFileFromPath(key);
            if ((key != filepath) && (clickX == value.xCoord) && (clickY == value.yCoord)) {
                // IF IT'S A FOLDER IT SHOULD BECOME IT'S CHILD
                // BLOOD FOR THE FOLDER
                if (targetIconNode.isFolder()) {
					for (let icon of selectedList) {
                    	delete iconDict[icon.filepath];
						targetIconNode.adopt(getFileFromPath(icon.filepath));
					}
                    return;
                }	
			}
		}
		for (let icon of selectedList) {
			delete iconDict[icon.filepath];	
		}
		for (let icon of selectedList) {
			let relY = parseInt(icon.style.top) - trueStartY;
			let relX = parseInt(icon.style.left) - trueStartX;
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
