var fatTeto = desktop.querySelector(".fatTeto");

function ghostEffect(div, seconds=3) {
	div.classList.add("ghostanim");
	setTimeout(() => {div.classList.remove("ghostanim")}, 1000*seconds);
}

function fatTetoSplash() {
	ghostEffect(fatTeto);
}
