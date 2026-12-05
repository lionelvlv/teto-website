class ActionBar {
	constructor(parentElem, funcExec, first=null) {
		this._histIndex = 0;
		this._histList = [first];
		this.funcExec = funcExec;
		this.element = this.initActionBar(parentElem);
		let btnList = this.initBtns();
		this.backBtn = btnList[1];
		this.fwdBtn = btnList[0];
	}

	set histIndex(index) {
		this._histIndex = index;
	}

	get histIndex() {
		return this._histIndex;
	}

	get histList() {
		return this._histList;
	}

	pushHistory(elem) {
		this.updateHistIndex(elem);
	}

	updateHistIndex(elementToTrack, btnPress=false, btn=null) {
		if (!btnPress) { 
			this._histList = this.histList.slice(0, this.histIndex + 1);
			this._histList.push(elementToTrack);
			this._histIndex++;
		// backward
		} else if (btnPress && btn == this.backBtn) {
			this._histIndex--;
		//forward
		} else if (btnPress && btn == this.fwdBtn) {
			this._histIndex++;
		}
		if (this.histIndex == 0) {
			this.backBtn.querySelector(".back-btn-img").classList.add("disabled");
		} else {
			this.backBtn.querySelector(".back-btn-img").classList.remove("disabled");
		}
		if (this.histIndex == this.histList.length - 1) {
			this.fwdBtn.querySelector(".fwd-btn-img").classList.add("disabled");
		} else {
			this.fwdBtn.querySelector(".fwd-btn-img").classList.remove("disabled");
		}
	}

	initActionBar(parentElem) {
		let actionbar = document.createElement("div");
		actionbar.className = "action-bar";
		parentElem.prepend(actionbar);
		return actionbar;
	}

	getRecentElem() {
		return this.histList[this.histIndex];
	}

	initBtns() {
		let fwdBtn = document.createElement("div");
		fwdBtn.className = "fwd-btn";
		let fwdBtnImg = document.createElement("img");
		fwdBtnImg.src = "./assets/fileexplorer/fwdbtn.png";
		fwdBtnImg.className = "fwd-btn-img disabled";
		fwdBtn.appendChild(fwdBtnImg);

		let backBtn = document.createElement("div");
		backBtn.className = "back-btn";
		let backBtnImg = document.createElement("img");
		backBtnImg.src = "./assets/fileexplorer/backbtn.png";
		backBtnImg.className = "back-btn-img disabled";
		backBtn.appendChild(backBtnImg);
		let backSpan = document.createElement("span");
		backSpan.innerHTML = "Back";
		backBtn.appendChild(backSpan);
	  backBtn.addEventListener("click",() => { this.backButton()});
		fwdBtn.addEventListener("click", () => {this.fwdButton()});
		this.element.appendChild(backBtn);
		this.element.appendChild(fwdBtn);
		return [fwdBtn, backBtn];
	}
		
		backButton() {
			if (this.histList.length <= 0 || this.histIndex == 0) {
				return;
		}
			this.updateHistIndex(null, true, this.backBtn);
			let elementToTrack = this.histList[this.histIndex];
			this.funcExec(elementToTrack);
		}

		
		fwdButton() {
			if (this.histList.length <= 0 || (this.histIndex == this.histList.length - 1)) {
				return;
			}
			this.updateHistIndex(null, true, this.fwdBtn);
			let elementToTrack = this.histList[this.histIndex];
			this.funcExec(elementToTrack);
		}
}
