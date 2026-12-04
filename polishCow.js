let polishcowScript = (w) => {
	let currTime = 0;
	let timerDiv = w.content.querySelector(".timer");
	var audio = new Audio('./assets/music/polishcow.mp3');
	audio.play();

	w.closeCallBack = stopmusic;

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
registerProgram("polishcow", polishcowScript, "polishcow", "assets/icons/polishcow.jpg", 500, 500);
