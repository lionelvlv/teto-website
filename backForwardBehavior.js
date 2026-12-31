class BackForwardBehavior {
	constructor(initLocator, locationChange, bckBtn, fwdBtn) {
		this.locationChange = locationChange;

		this.history = [initLocator];
		this.index = 0;

		this.bckBtn = bckBtn;
		this.fwdBtn = fwdBtn;
		bckBtn.addEventListener("click", () => this.bckBtnPress());
		fwdBtn.addEventListener("click", () => this.fwdBtnPress());
		this.updateButtons();
	}

	rebase(newLocator) {
		this.index++;
		if (this.index == this.history.length) {
			if (this.history[this.index - 1] == newLocator) {
				this.index--;
				return;
			}
			this.history.push(newLocator);
		}
		else if (this.history[this.index] != newLocator) {
			this.history = this.history.slice(0, this.index);
			this.history.push(newLocator);
		}
		this.locationChange(this.history[this.index]);
		this.updateButtons();
	}
		
	updateButtons() {
		this.fwdBtn.classList.toggle("disabled", this.index == this.history.length - 1);
		this.bckBtn.classList.toggle("disabled", this.index == 0);
	}

	fwdBtnPress() {
		if (this.index != this.history.length - 1) {
			this.index++;	
			if (!this.locationChange(this.history[this.index])) {
				this.index--;
			}
		}
		this.updateButtons();
	}

	bckBtnPress() {
		if (this.index != 0) {
			this.index--;	
			if (!this.locationChange(this.history[this.index])) {
				this.index++;
			}
		}
		this.updateButtons();
	}
}
