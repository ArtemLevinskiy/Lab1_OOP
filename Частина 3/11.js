function isJsFile(filename) {
	return filename.endsWith(".js");
}

console.log(isJsFile("test.js"));
console.log(isJsFile("index.html"));

