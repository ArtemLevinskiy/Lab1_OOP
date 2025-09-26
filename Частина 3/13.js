function replaceWord(text, oldWord, newWord) {
	return text.replace(new RegExp(oldWord, "g"), newWord);
}

console.log(replaceWord("I love JS, JS is great", "JS", "JavaScript"));
