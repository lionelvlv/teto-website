var fatTeto = desktop.querySelector(".fatTeto");

function ghostEffect(div, seconds=3) {
	div.style.animationDuration = seconds + "s"; 
	div.classList.add("ghostanim");
	setTimeout(() => {div.classList.remove("ghostanim"); div.style.removeProperty("animationDuration");}, 1000*seconds);
}

function fatTetoSplash() {
	ghostEffect(fatTeto);
}
