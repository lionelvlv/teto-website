var programRegistry = []
function registerProgram(id, script, title, icon, w = 600, h = 300, x = 100, y = 100) {
	programRegistry[id] = { id: id,
							script: script,
							title: title,
							icon: icon,
							width: w,
							height: h };
}

class Window {
	constructor(id, filepath) {
		let reg = programRegistry[id];
		this._element = makeWidget(	reg.id, 
									reg.title, 
									reg.width, reg.height, 
									reg.x, reg.y, 
									reg.icon);

		this._content = this.element.querySelector(".widgetContent");
		this._title = reg.title;
		this._filepath = filepath;
		this.closeCallBack = undefined;

		programRegistry[id].script(this); 
	}
	
	set title(t) {
		updateName(t, this.element);	
		this._title = t;
	}

	get title() {
		return this._title;
	}
	
	get element() {
		return this._element;
	}
	get content() {
		return this._content;
	}
	get filepath() {
		return this._filepath;
	}

	disableTitleBarButton(b) {
		var button;
		switch (button) {
			case "close":
				button = querySelector(".close");
				break;
			case "maximize":
				button = querySelector(".fullscreen");
				break;
			case "minimize":
				button = querySelector(".minimize");
				break;
		}
		button.style.display = "none";
	}	
	
	
	close() {
		if (this.closeCallBack) {
			this.closeCallBack();
		}
		close(this.element);
	}

	
}
