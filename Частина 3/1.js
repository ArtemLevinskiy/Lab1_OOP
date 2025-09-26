let persons = [
    { name: "John", age: 23, city: "Boston" },
    { name: "Artem", age: 19, city: "Kyiv" },
    { name: "Alina", age: 14, city: "Diviziya" },
    { name: "Masha", age: 18, city: "Kyiv" },
    { name: "Ben", age: 32, city: "Miami" },
];

persons.groupName = "A"
persons.teacher = "Joan Doe"
persons.year = "2023"

for (let i = 0; i < persons.length; i++) {
	console.log(persons[i]);
}

for (const person of persons) {
	console.log(person);	
}

for (const key in persons) {
	console.log(key, persons[key]);
}

console.log(persons.groupName, persons.teacher, persons.year);
