class AddressBar {
	constructor(start, input, onChange) {
		this.input = input;
		this.input.value = start;
		this.onChange = onChange;
		input.addEventListener("change", (e) => {this.change(e);});
	}

	change(e) {
		this.onChange(this.input.value);
	}	
}
