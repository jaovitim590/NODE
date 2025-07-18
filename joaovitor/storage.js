import fs from "fs"

const action = process.argv[2]
const key = process.argv[3]
const value = process.argv[4]

const dados = JSON.parse(String(fs.readFileSync("./storage.json")));

if (action == "get"){
    console.log(dados[key])
}