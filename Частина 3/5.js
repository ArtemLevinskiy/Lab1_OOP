let persons = [
    { name: "John", age: 23, city: "Boston" },
    { name: "Artem", age: 19, city: "Kyiv" },
    { name: "Alina", age: 14, city: "Diviziya" },
    { name: "Masha", age: 18, city: "Kyiv" },
    { name: "Ben", age: 32, city: "Miami" },
];

let desctiptions = persons.map(p => `${p.name} from ${p.city} born in ${new Date().getFullYear() - p.age}`);

console.log(desctiptions);
