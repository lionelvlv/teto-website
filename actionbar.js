class ActionBar {
	constructor(parentElem, funcExec) {
		this._histIndex = 0;
		this._histList = [];
		this.element = this.initActionBar(parentElem);
		let btnList = this.initBtns(this._histList, funcExec, this.element);
		console.log(btnList);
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

	updateHistIndex(elementToTrack, btnPress=false, btn=null, histList=this.histList) {
		if (!btnPress) { 
			histList = histList.slice(0, this.histIndex + 1);
			histList.push(elementToTrack);
			this.histIndex++;
		// backward
		} else if (btnPress && btn == this.backBtn) {
			this.histIndex--;
		//forward
		} else if (btnPress && btn == this.fwdBtn) {
			this.histIndex++;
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


	initBtns(histList, funcExec, actionBar) {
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

		backBtn.addEventListener("click", backButton);
		function backButton() {
			if (this.histList.length <= 0 || this.histIndex == 0) {
				return;
		}
			this.updateHistIndex(null, true, backBtn);
			let elementToTrack = histList[this.histIndex];
			funcExec(elementToTrack);
		}

		fwdBtn.addEventListener("click", fwdButton);
		function fwdButton() {
			if (this.histList.length <= 0 || (this.histIndex == this.histList.length - 1)) {
				return;
			}
			this.updateHistIndex(null, true, fwdBtn);
			let elementToTrack = histList[this.histIndex];
			funcExec(elementToTrack);
		}
		actionBar.appendChild(backBtn);
		actionBar.appendChild(fwdBtn);
		return {fwdBtn, backBtn};
	}
}
