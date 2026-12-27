let audioPool = [];
const POOL_SIZE = 80;
for (let i = 0; i < POOL_SIZE; i++) {
	audioPool.push(new Audio("./assets/sounds/error.mp3"));
}
let index = 0;
//const ALERT_SOUND = new Audio('./assets/sounds/error.mp3')
let alertScript = (w) => {
	let widget = w.element;
	var minimizeBtn = widget.querySelector(".minimize");
	var fullscreenBtn = widget.querySelector(".fullscreen");
	w.disableTitleBarButton("maximize");
	w.disableTitleBarButton("minimize");

	var alertmsg = widget.querySelector(".alertspan");
	var alertbox = widget.querySelector(".alertbox");
	var alertIcon = widget.querySelector(".alertIcon");
	var drawerElem = widget.querySelector(".drawer")
	audioPool[index].currentTime = 0;
	audioPool[index].play();
	index = (index + 1) % POOL_SIZE;
	const ALERT_ICON = 'assets/icons/error.png'
	alertIcon.src = ALERT_ICON;

	// {btn: btn, event: event}
	function populateDrawer(btnObjLst) {
		for (i=0; i < btnObjLst.length; i++) {
			let currElem = btnObjLst[i];
			let currBtn = currElem.btn;
			currBtn.className = "dialogBtn";
			let currEvent = currElem.event;
			currBtn.innerHTML = currElem.text;
			if (currEvent) {
				currBtn.addEventListener("click", currEvent);
			} else {
				currBtn.addEventListener("click", (event) => closeWidget(currBtn));
			}
			drawerElem.appendChild(currBtn);
		}
	}

	basic = [
		{
			"text": "OK",
			"btn" : document.createElement("button"),
			"event" : null,
		},
	];

	populateDrawer(basic);
}
registerProgram("alert", alertScript, "Windows", "assets/icons/windowsxplogo.png", 562, 131, 650, 330); 

function createAlert(msg) {
	let w = new Window("alert", "c:/");
	var alertms = w.content.querySelector(".alertspan");
	alertms.innerHTML = msg;
}


