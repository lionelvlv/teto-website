class ActionBar {
	constructor(parentElem, funcExec) {
		this._histIndex = 0;
		this._histList = [];
		this.element = initActionBar(parentElem);
		let btnList = initBtns(this._histList, funcExec, this.element);
		this.backBtn = btnList[1];
		this.fwdBtn = btnList[0];
	}

	set histIndex(index) {
		this.histIndex = index;
	}

	get histIndex() {
		return this.histIndex;
	}

	get histList() {
		return this._histList;
	}

	updateHistIndex(elementToTrack, btnPress=false, btn=null, histList=this_.histList) {
		if (!btnPress) { 
			histList = histList.slice(0, _histIndex + 1);
			histList.push(elementToTrack);
			this._histIndex++;
		// backward
		} else if (btnPress && btn == backBtn) {
			this._histIndex--;
		//forward
		} else if (btnPress && btn == fwdBtn) {
			this._histIndex++;
		}
	}

	initActionBar(parentElem) {
		let actionbar = document.createElement("div");
		actionbar.className = "action-bar";
		parentElem.appendChild(actionbar);
	}


	initBtns(histList, funcExec, actionBar) {
		let fwdBtn = document.createElement("div");
		fwdBtn.className = "fwd-btn";
		let fwdBtnImg = document.createElement("button");
		fwdBtnImg.src = "./assets/fileexplorer/fwdbtn.png";
		fwdBtn.className = "fwd-btn-img disabled";
		fwdBtn.appendChild(fwdBtnImg);

		let backBtn = document.createElement("div");
		backBtn.className = "back-btn";
		let backBtnImg = document.createElement("button");
		backBtnImg.src = "./assets/fileexplorer/backbtn.png";
		backBtn.className = "back-btn-img disabled";
		backBtn.appendChild(backBtnImg);

		backBtn.addEventListener("click", () => backButton());
		function backButton() {
			if (this._histList.length <= 0 || this._histIndex == 0) {
				return;
		}
			updateHistIndex(null, true, backBtn);
			let elementToTrack = histList[this._histIndex];
			funcExec(elementToTrack);
		}

		fwdBtn.addEventListener("click", fwdButton);
		function fwdButton() {
			if (this._histList.length <= 0 || (this._histIndex == this._histList.length - 1)) {
				return;
			}
			updateHistIndex(null, true, fwdBtn);
			let elementToTrack = histList[this._histIndex];
			funcExec(elementToTrack);
		}
		actionBar.appendChild(fwdBtn);
		actionBar.appendChild(backBtn);
		return {fwdBtn, backBtn};
	}
}
