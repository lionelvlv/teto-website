widgetScripts["polishcow"] = (widget) => {
	let currTime = 0;
	let timerDiv = widget.querySelector(".timer");
	var audio = new Audio('./assets/music/RickRoll.mp3');
	audio.play();
	audio.volume = 0.2;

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
