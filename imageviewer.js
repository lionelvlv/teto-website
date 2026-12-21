let imageViewerScript = (w) => {
	let image = w.content.querySelector(".imageviewer-image");
	image.src = getFileFromPath(w.filepath).data;
}
registerProgram("imageviewer", imageViewerScript, "imageviewer", "assets/icons/pear.png");
