widgetScripts["alert"] = (widget) => {
	var minimizeBtn = widget.querySelector(".minimize");
	var fullscreenBtn = widget.querySelector(".fullscreen");

	minimizeBtn.remove();
	fullscreenBtn.remove();

	var alertmsg = widget.querySelector(".alertspan");
	var alertbox = widget.querySelector(".alertbox");
	var alertIcon = widget.querySelector(".alertIcon");
	var drawerElem = widget.querySelector(".drawer")

	const ALERT_SOUND = new Audio('./assets/sounds/error.mp3')
	const ALERT_ICON = 'assets/icons/alert.png'

	alertmsg.innerHTML = "TEST ALERT MESSAGE";
	alertIcon.src = ALERT_ICON;

	ALERT_SOUND.play();

	// {btn: btn, event: event}
	function populateDrawer(btnObjLst) {
		for (i=0; i < btnObjLst.length; i++) {
			let currElem = btnObjLst[i];
			let currBtn = currElem.btn;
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

	test = [
		{
			"text": "yes",
			"btn" : document.createElement("button"),
			"event" : null,
		},
	];

	populateDrawer(test);
}
makeWidget('alert', 'test alert', 562, 131, 100, 100);

