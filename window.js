var programRegistry = {};
function registerProgram(id, script, title, icon, w = 500, h = 500, x = 100, y = 100) {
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
									reg.icon, true);

		this._content = this.element.querySelector(".widgetContent");
		this._title = reg.title;
		this._filepath = filepath;
		this._closeCallBack = undefined;
		this.maxWidth = 99999;
		this.maxHeight = 99999;
		this.minWidth = 100;
		this.minHeight = 100;
		
		this._element.windowObject = this;
		
		let script = programRegistry[id].script;
		if (script) {
			script(this);
		} 
	}
	
	bringToForeground() {
		this._element.style.setProperty("z-index", String(lastWidgetIndex++));
	}
	get isForeground() {
		return parseInt(this._element.style.getPropertyValue("z-index")) == lastWidgetIndex -1;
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
	
	set closeCallBack(f) {
		this.element.closeCallback = f;
	}
	
	disableTitleBarButton(b) {
		var button;
		switch (b) {
			case "close":
				button = this.element.querySelector(".close");
				break;
			case "maximize":
				button = this.element.querySelector(".fullscreen");
				break;
			case "minimize":
				button = this.element.querySelector(".minimize");
				break;
		}
		button.style.display = "none";
	}	
	
	
	close() {
		close(this.element);
	}
}
