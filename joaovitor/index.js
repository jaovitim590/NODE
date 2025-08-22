import express from "express"
import {promises as fs} from "fs"
import path from "path"
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express()
const port = 3000

app.use(express.json())

async function salvar(json){
    console.log('Função salvar chamada com:', json);
    const path_dados = path.join(__dirname, 'storage.json');
    let dados_atuais = [];
    try {
        const data = await fs.readFile(path_dados, 'utf-8');
        try {
            dados_atuais = JSON.parse(data);

            if (!Array.isArray(dados_atuais)) {
                dados_atuais = [dados_atuais];
            }
        } catch(parseError) {
            console.error('Erro ao parsear JSON do arquivo:', parseError);
            dados_atuais = [];
        }
    } catch (err) {
        if (err.code !== 'ENOENT') {
            console.error('Erro ao ler arquivo:', err);
            throw err;
        }

    }

    dados_atuais.push(json);

    try {
        console.log('Salvando dados:', dados_atuais);
        await fs.writeFile(path_dados, JSON.stringify(dados_atuais, null, 2));
    } catch(writeErr) {
        console.error('Erro ao escrever arquivo:', writeErr);
        throw writeErr;
    }

    return { mensagem: "Dados salvos com sucesso!", dados: json };
}



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/teste', (req, res) =>{
    res.send('rota teste')
})

app.post("/save", async (req, res)=> {
    console.log('Recebido no body:',JSON.stringify(req.body, null, 2));
    const save_novo = req.body
    try{
    const save_criado = await salvar(save_novo)
    res.status(200).json(save_criado)
    }catch(error){
        res.status(500).json({"error":"erro ao salvar",
            "detalhes": error.message
        })
    }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
