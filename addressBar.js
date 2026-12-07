class AddressBar {
	constructor(parentElem) {
		this.addressBar = null;
		this.addrIcon = null;
		this.addrText = null;
		init(parentElem);
	}

	init(parentElem) {
		let addressBar = document.createElement("div");
		addressBar.className = "address-bar";
		let addrSpan = document.createElement("span");
		addrSpan.innerHTML = "Address";
		addressBar.appendChild(addrSpan);
		let addressBox = document.crateElement("div");
		addressBox.className = "address-box";
		addressBar.appendChild(addressBox);

		let addrIcon = document.createElement("img");
		addrIcon.className = "address-bar-icon";
		addrIcon.src = "./assets/icons/folder.png";
		addressBox.appendChild(addrIcon);

		let addrText = document.createElement("input");
		addrText.type = "text";
		addrText.className = "address-text";
		addressBox.appendChild(addrText);

		parentElem.appendChild(addressBar);
	}


}
