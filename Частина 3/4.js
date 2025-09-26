let arr1 = [1, 2, 3]
let arr2 = [4, 5, 6]

console.log(arr1.concat(arr2));

console.log([...arr1, ...arr2]);


let merged = []
for (let el of arr1) merged.push(el);
for (let el of arr2) merged.push(el);
console.log(merged);
