let calculatorScript = (w) => {
	w.maxHeight = 250;
	w.minHeight = 250;
	w.maxWidth = 228;
	w.minWidth = 228;
	let buttonGrid = w.content.querySelector(".buttonGrid");
	let currNum = "";
	let storedNum = "";
	let op;
	buttonGrid.addEventListener("click", (event) => {willHePerform(event.target.innerHTML)})
	let numberOutput = w.content.querySelector(".numberOutput");

function update(msg) {
	numberOutput.innerHTML = msg;
}

function reset() {
	currNum = "";
	savedNum = "";
	op = "";
	update("");
}

function appendNum(num) {
	currNum += num;
	update(currNum);
}

function appendOp(operand) {
	if (currNum == "") return;

	if (currNum && storedNum) {
		calculate();
	}
	op = operand;
	storedNum = currNum;
	currNum = "";
	update(storedNum);
}

function calculate() {
	if (!storedNum || !currNum) return;
	let result;
	let num1 = parseFloat(storedNum);
	let num2 = parseFloat(currNum);
	switch (op) {
		case '+' :
			result = num1 + num2;
			break;
		case '-':
			result = num1 - num2;
			break;
		case '*':
			result = num1 * num2;
			break;
		case '/':
			if (num1 == 0) {
				return;
			}
			result = num1 / num2
			break;
		default:
			return;
	}

	currNum = result.toString();
	op = "";
	storedNum = "";
	update(currNum);
}

function willHePerform(key) {
	if (key.length > 9 || typeof key != 'string' || key == null || key == undefined) {
		return;
	}
	switch(key) {
		case "/":
		case "-":
		case "+":
		case "*":
			appendOp(key);
			break;
		case "sqrt":
			if (!currNum) break;
			currNum = Math.sqrt(currNum).toString();
			update(currNum);
			break;
		case "+/-":
			if (!currNum) break;
			currNum = eval(currNum * -1).toString();
			update(currNum);
			break;
		case "1/x":
			if (!currNum || currNum == 0) break;
			currNum = eval(1 / currNum).toString();
			update(currNum);
			break;
		case "%":
			if (!currNum || currNum == 0) break;
			currNum = eval(currNum / 100).toString();
			update(currNum);
		case "=":
			calculate();
			break;
		case ".":
			if (currNum.includes(".")) break;
			if (!currNum) {
				currNum = "0";
			}
			currNum += ".";
			update(currNum);
			break;
		case "CE":
			update("");
			savedNum = "";
			break;
		case "C":
			reset();
			break;
		case "Backspace":
			if (!currNum) return;
			currNum = currNum.substring(0, currNum.length - 1);
			update(currNum);
			break;
		// number case
		default:
			num = key;
			appendNum(num);
			break;
	}
}

};
registerProgram("calculator", calculatorScript, "Calculator", "./assets/icons/calculator.png", 250, 250);
