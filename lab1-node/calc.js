const [op, a, b] = process.argv.slice(2);
const x = Number(a),
    y = Number(b);
let result;

switch (op) {
    case "add":
        result = x + y;
        break;
    case "sub":
        result = x - y;
        break;
    case "mul":
        result = x * y;
        break;
    case "div":
        result = x / y;
        break;
    default:
        console.log("Unknown operation");
}

if (result !== undefined) console.log("Result = " + result);
