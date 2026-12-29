let wordleScript = (w) => {
	w.maxHeight = 379;  
	w.minHeight = 379;  
	w.maxWidth = 281;  
	w.minWidth = 281;  

	let widget = w.element;
	let answerDiv = widget.querySelector(".answer");
	var wordlerows = widget.querySelector(".wordle-rows"); 
	var letters = widget.querySelector(".letters");
	letters.addEventListener("click", (event) => {handleInput(event.target.innerHTML)})

	const MAX_GUESSES = 6;
	const ROW_LENGTH = 5;

	var currGuess = 0;
	var currGuessLen = 0;
	var currRowIndex = 0;
	var guess = { text: "", };
	var gameOver = { over: false, };
	var button = widget.querySelector(".wordle-button");
	button.addEventListener("click", () => endGame());

	document.addEventListener("keydown", function(event) {
		if (!w.isForeground) {
			return;
		}
		var key = event.key;
		handleInput(key);
	}
	);

	function handleInput(key) {
		if (key == '⌫') {
			key = 'Backspace';
		} else if (key == 'ENTER') {
			key = 'Enter';
		}
		var colIndex = currGuessLen;
		if (isBackspace(key)) {
			if (guess.text.length > 0 && colIndex > 0) {
				var currElem = getElem(colIndex - 1, currRowIndex);
				currElem.innerHTML = "";
				currGuessLen -= 1;
				// string pop here 
				guess.text = guess.text.substring(0, guess.text.length - 1);
			}
			return;
		}
		if ((colIndex < ROW_LENGTH) && (isValidInput(key)) && !(gameOver.over)) {
			var currElem = getElem(colIndex, currRowIndex);
			currElem.innerHTML = key;
			currElem.classList.add("active");
			setTimeout(() => {currElem.classList.remove("active")}, 150);
			guess.text = guess.text + key.toLowerCase();
			currGuessLen++;
		} 
		// @SOURCE: https://stackoverflow.com/questions/7060750/detect-the-enter-key-in-a-text-input-field
		if ((isEnter(key)) && colIndex >= ROW_LENGTH && isValidWord(guess)) {
			// process row here
			letterMap = new Map();
			for (let z = 0; z < word.length; z++) {
				var currChar = word[z];
				if (!letterMap.hasOwnProperty("currChar")) {
					letterMap[currChar] = 1;
				} else {
					letterMap[currChar] += 1;
				}
			}
			
			// UPDATE COLORS HERE
			flipAnimRow(currRowIndex);

			for (let i=0; i < ROW_LENGTH; i++) {
				var currElem = getElem(i, currRowIndex);
				if (guess.text[i] == word[i]) {
					rightLetter(currElem); 
					letterMap[guess.text[i]] -= 1;
				} else {
					wrongLetter(currElem);
				}

			}
			// process yellows
			for (let i=0; i < ROW_LENGTH; i++) {
				var currElem = getElem(i, currRowIndex);
				if (!(guess.text[i] == word[i]) && (letterMap[guess.text[i]] > 0)) {
					wrongBox(currElem);
					letterMap[guess.text[i]] -= 1;
				}
			}

			if ((guess.text == word) && !gameOver.over) {
				addPromptButton();
				return;

			} else {
				currGuess++;
				nextRow();
			}
		} else if (colIndex >= (ROW_LENGTH) && isEnter(key)) {
			// INVALID INPUT HANDLED HERE
			for (let z = 0; z < ROW_LENGTH; z++) {
				let elem = getElem(z, currRowIndex);
				elem.classList.add("shake");
				setTimeout(() => {elem.classList.remove("shake")}, 500);
			}
		} 

		if (currGuess >= MAX_GUESSES && !gameOver.over) {
			answerDiv.innerHTML = word;
			ghostEffect(answerDiv, 7);
			addPromptButton();
			return;
		}
	}

	function flipAnimRow(rowIndex, colIndex=0) {
		for (let i = 0; i < ROW_LENGTH; i++) {
			let elem = getElem(i, rowIndex);	
			elem.classList.add("flip");
			elem.style.setProperty("animation-delay", (200 * i) + "ms");
		}
//		if (colIndex == ROW_LENGTH) {
//			return;
//		}
//		if (colIndex < ROW_LENGTH) {
//			getElem(colIndex, rowIndex).classList.add("flip");
//			setTimeout(() => {flipAnimRow(rowIndex, colIndex + 1)}, 200); 
//		}
	}


	function isEnter(key) {
		return (key == 'Enter');
	}

	function isBackspace(key) {
		return (key == 'Backspace');
	}
	function getElem(colIndex, rowIndex) {
		var row = getWordlerow(rowIndex);
		return row.children[colIndex];
	}

	function getWordlerow(rowIndex) {
		return wordlerows.children[rowIndex];
	}

	function endGame() {
		if (gameOver.over == false) {
			return;
		}
		button.style.opacity = 0;
		gameOver.over = false;
		resetRows();
		currGuess = 0;
		currRowIndex = 0;
		currGuessLen=0;
		guess.text="";
		word = pullWord();
	}

	function addPromptButton() {
		button.style.opacity = 1;
		gameOver.over = true;
		var tetosound = new Audio("./assets/sounds/teto.mp3");
		tetosound.play();
		fatTetoSplash();
	}

	function resetRows() {
		for (let i=0; i<ROW_LENGTH; i++) {
			for (let j=0; j<MAX_GUESSES; j++) {
				// console.log(i,j);dd
				var elem = getElem(i, j);
				// console.log(elem);
				elem.innerHTML = "";
				elem.classList.remove("correct", "wrong", "flip", "active", "yellow");
				elem.style.setProperty("animation-delay", "0ms");
			}
		}
		resetKeyboard();
	}

	function resetKeyboard() {
		for (keyboard of letters.children) {
			for (letter of keyboard.children) {
				letter.classList.remove("correct", "wrong", "yellow");
			}
		}
	}

	function buildBoard() {
		word = pullWord();
		for (let i = 0; i < MAX_GUESSES; i++) {
			var row = document.createElement("div");
			row.className = "wordle-row";
			for (let j = 0; j < ROW_LENGTH; j++) {
				var elem = document.createElement("p");
				elem.className = "wordle-elem";
				row.appendChild(elem);
			}
			wordlerows.appendChild(row);
		}
	}

	buildBoard();

	// need to reference 5-word dictionary, if not valid word, do not process input
	function isValidWord(word) {
		return validWords.includes(word.text);
	}

	function pullWord() {
		var arrSize = wordBank.length;
		var magicNumber = Math.floor(Math.random() * arrSize);
		return wordBank[magicNumber];
	}

	function nextRow() {
		currRowIndex++;
		guess.text="";
		currGuessLen=0;
	}

	function isValidInput(str) {
		// @SOURCE: https://stackoverflow.com/questions/9862761/how-to-check-if-character-is-a-letter-in-javascript
		return str.length === 1 && str.match(/[a-z]/i);
	}

	// right letter in right spot? green
	// right letter in wrong spot? yellow
	// wrong letter? grey
	function wrongLetter(div) {
		div.classList.add("wrong");
		div.classList.remove("active");
		let currLetterelem = letters.querySelector(".letter." + div.innerHTML.toLowerCase());
		currLetterelem.classList.add("wrong");
	}

	function rightLetter(div) {
		div.classList.add("correct");
		div.classList.remove("active");
		let currLetterelem = letters.querySelector(".letter." + div.innerHTML.toLowerCase());
		currLetterelem.classList.add("correct");
	}

	function wrongBox(div) {
		div.classList.add("yellow");
		div.classList.remove("active");
		let currLetterelem = letters.querySelector(".letter." + div.innerHTML.toLowerCase());
		currLetterelem.classList.add("yellow");
	}
}
registerProgram("wordle", wordleScript, "wordle", "assets/icons/wordle.png", 281, 379);


