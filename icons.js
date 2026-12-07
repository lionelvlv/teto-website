var iconContainer = document.getElementsByClassName("iconContainer")[0];
const ICONSIZE = 110;
const MAXVERTICALOFFSET = 1080 - 300;
var iconDict = {};

class IconObj {
    constructor(xCoord, yCoord) {
        this.xCoord = xCoord;
        this.yCoord = yCoord;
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
	let horizontaloffset = 0
	let verticaloffset = 0;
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
	
	    icon.style.top = verticaloffset + "px";
	    icon.style.left = horizontaloffset + "px";
	    icon.ondblclick = node.value ?? (() => {node.open()});
	    icon.style.setProperty("position", "absolute");
	    iconContainer.appendChild(icon);
      icon.addEventListener("mousedown", (event) => dragMouseDown(event, icon, node.generateStrFilePath()));
      if (node.generateStrFilePath() in iconDict) {
          let iconInst = iconDict[node.generateStrFilePath()];
          icon.style.left = iconInst.xCoord;
          icon.style.top = iconInst.yCoord;
      } else {
          // add it to the arr
          iconDict[node.generateStrFilePath()] = new IconObj(icon.style.left, icon.style.top)
          // set its position
          verticaloffset += ICONSIZE;
          if (verticaloffset > MAXVERTICALOFFSET) {
              verticaloffset = 0;
              horizontaloffset += ICONSIZE;
          }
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
        icon.style.position = 'absolute';
        let y = snapToGrid(Math.max(Math.min(e.clientY, 800), 0), ICONSIZE) + 'px';
        let x = snapToGrid(Math.max(Math.min(e.clientX, 1800), 0), ICONSIZE) + 'px';
        let dictCopy = {...iconDict};
        for (const [key, value] of Object.entries(dictCopy)) {
            let targetIconNode = getFileFromPath(key);
            if ((key != filepath) && (x == value.xCoord) && (y == value.yCoord)) {
                // IF IT'S A FOLDER IT SHOULD BECOME IT'S CHILD
                // BLOOD FOR THE FOLDER
                console.log(targetIconNode);
                if (targetIconNode.isFolder()) {
                    delete iconDict.filepath;
                    targetIconNode.adopt(getFileFromPath(filepath));
                }
                // ICON EXISTS SO KILL IT WITH FIRE
                else if (key != filepath) {
                    console.log("not allowed grrr");
                    return;
                }
            }

            
        }
        icon.style.left = x;
        icon.style.top = y;
        iconDict[filepath] = new IconObj(x, y);
    }
}

