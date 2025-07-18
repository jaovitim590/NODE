import { countarletras } from "./count.js";
import { readFileSync } from "fs";

console.log("Hello, world");

const name = process.argv[2];
const password = process.argv[3];

if (password === "75") {
    console.log(`senha correta!`);
} else {
    console.log("senha invalida!");
}

try {
    const list = readFileSync("./names.txt");
    const res = list.includes(name) ? "está" : "não está";
    console.log(`Seu nome ${res} no banco de dados`);
} catch (error) {
    console.log("Erro ao ler o arquivo:", error.message);
}
