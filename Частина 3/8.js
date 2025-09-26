let persons = [
    { name: "John", age: 23, city: "Boston" },
    { name: "Artem", age: 19, city: "Kyiv" },
    { name: "Alina", age: 14, city: "Diviziya" },
    { name: "Masha", age: 18, city: "Kyiv" },
    { name: "Ben", age: 32, city: "Miami" },
];

function getUserData(name) {
	const user = persons.find(p => p.name === name);
	if (!user) throw new Error("Unable to find user");
	return user;
}

function showUserIndo(name) {
	console.log("Loading");
	try {
		const user = getUserData(name);
		console.log(user);
	} catch (err) {
		console.log(err.message);		
	}
	console.log("Loading finished");
}

showUserIndo("John")
showUserIndo("Unknown")