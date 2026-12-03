widgetScripts["polishcow"] = (widget) => {
	let currTime = 0;
	let timerDiv = widget.querySelector(".timer");
	var audio = new Audio('./assets/music/polishcow.mp3');
	audio.play();

	widget.closeCallback = stopmusic;

	function stopmusic() {
		audio.pause();
	}

	audio.loop = true;

	function updateTime() {
		timerDiv.innerHTML = currTime + " seconds.";
		currTime++;
	}
	window.setInterval(updateTime, 1000);

};
console.log("Hi i made this not lionel");
