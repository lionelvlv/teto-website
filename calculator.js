let calculatorScript = (w) => {
	w.maxHeight = 250;
	w.minHeight = 250;
	w.maxWidth = 228;
	w.minWidth = 228;
	let buttonGrid = w.content.querySelector(".buttonGrid");
	let output = "";
	buttonGrid.addEventListener("click", (event) => {willHePerform(event.target.innerHTML)})
	let numberOutput = w.content.querySelector(".numberOutput");
function willHePerform(key) {
	if (key.length > 9 || typeof key != 'string' || key == null || key == undefined) {
		return;
	}
	switch(key) {
		case "/":
		case "*":
		case "-":
		case "+":
			if (output.length >= 3) {
				try {
					let result = eval(output);
					numberOutput.innerHTML = result;
					output = result;
				} catch (error) {
					console.log("i weep");
					console.log(output);
				}
			}
			output += key;
			break;
		case "CE":
			numberOutput.innerHTML = "";
			break;
		case "C":
			numberOutput.innerHTML = "";
			output = "";
			break;
		case "Backspace":
			output = output.substring(0, output.length - 1);
			numberOutput.innerHTML = output;
			break;
		case "sqrt":
			output = Math.sqrt(eval(output));
			numberOutput.innerHTML = output;
		case "+/-":
			if (numberOutput.innerHTML.charAt(0) == "-") {
				numberOutput.innerHTML = numberOutput.innerHTML.substring(1, numberOutput.innerHTML.length);
			} else {
				numberOutput.innerHTML = '+' + numberOutput.innerHTML;
			}
			break;
		default:
			output += key;
			numberOutput.innerHTML = key;
			break;
	}
}

};
registerProgram("calculator", calculatorScript, "Calculator", "./assets/icons/calculator.png", 250, 250);
