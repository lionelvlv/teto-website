let startButton = document.getElementById("startbutton");
document.body.addEventListener("click", (event) => {
	startButton.classList.toggle("startmenuhighlighted", (event.target.closest("#startbutton") && !event.target.closest(".startMenuIcon")));
});
let startmenuleft = document.getElementById("startmenuleft");
let startmenuIcon = document.getElementById("startMenuIconTemplate");
let startmenuPrograms = ["c:\\Apps\\System\\Notes", "c:\\Apps\\System\\Command Prompt", "c:\\Apps\\System\\Paint", "c:\\Apps\\System\\File Explorer", "c:\\Apps\\System\\Internet Explorer"]
for (let smp of startmenuPrograms) {
	let node = thisPC.parseYourMom(smp);

	let smIcon = startmenuIcon.content.cloneNode(true).querySelector(".startMenuIcon");
	smIcon.querySelector(".startMenuIconImg").src = node.icon;
	smIcon.querySelector(".startMenuIconText").innerHTML = node.key;
	smIcon.onclick = () => { 
		startButton.classList.remove("startmenuhighlighted");
		node.open(); 
	};
	startmenuleft.prepend(smIcon);	
}	
shortcutImage.src = "assets/icons/shortcuticon.png"
