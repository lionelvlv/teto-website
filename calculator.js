let calculatorScript = (w) => {
	w.maxHeight = 250;
	w.minHeight = 250;
	w.maxWidth = 228;
	w.minWidth = 228;
	let buttonGrid = w.content.querySelector(".buttonGrid");
	let sum = 0;
	let input = "";
	let op = "";
	buttonGrid.addEventListener("click", (event) => {willHePerform(event.target.innerHTML)})
	let numberOutput = w.content.querySelector(".numberOutput");

function update(msg) {
	numberOutput.innerHTML = msg;
}

function willHePerform(key) {
	if (key.length > 9 || typeof key != 'string' || key == null || key == undefined) {
		return;
	}
	let result;
	switch(key) {
		case "/":
		case "-":
		case "+":
		case "*":
			op = key;
			if (input.length >= 3) {
				try {
					let result = eval(input);
					update(result);
					input = result;
				} catch (error) {
					console.log("i weep");
					console.log(input);
				}
			}
			input += key;
			break;
		case "CE":
			update("");
			break;
		case "C":
			update("");
			input = "";
			break;
		case "Backspace":
			input = output.substring(0, output.length - 1);
			update(input);
			break;
		case "sqrt":
			input = Math.sqrt(eval(input));
			update(input);
		case "+/-":
			result = eval(input * -1);
			update(result);
			input = result
			break;
		// number case
		default:
			input += key;
			update(key);
			break;
	}
}

};
registerProgram("calculator", calculatorScript, "Calculator", "./assets/icons/calculator.png", 250, 250);
