let persons = [
    { name: "John", age: 23, city: "Boston" },
    { name: "Artem", age: 19, city: "Kyiv" },
    { name: "Alina", age: 14, city: "Diviziya" },
    { name: "Masha", age: 18, city: "Kyiv" },
    { name: "Ben", age: 32, city: "Miami" },
];

let olderThan20 = persons.filter(p => p.age > 20);
console.log(olderThan20);
