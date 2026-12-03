// 1 - Importa o Express - ele CRIA e GERENCIA nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors  =  require("cors");

// 3 - Cria o SERVIDOR (como ligar um PC)
app = express();

// 4 - Ativa ps CORS - libera a comunicação entre front-ends e back-ends]
app.use(cors());

// 5 - Ativa o leitor de JSON
// - permite entender os dados recebidos
// sem isso, o servidor não consegue ler oque o form envia
app.use(express.json());

// 6 - Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato,
// essa função executa
app.post("/contato",(req,res) => {
     // 7 - req-body contém os dados enviados  pelo form (nome,email,mensagem)
     console.log(req.body) // Mostra os dados no terminal pra você ver

 // 8 - Envia uma resposta de volta para o navegador
 res.send("Mesagem recebida com sucesso!");
})

// 9 - Inicia o servidor na porta 3000
// Depois disso, o servidor fica "ouvindo" por novas mensagens
app.listen(3000, ()=> {
    console.log("Servidor rodando em https://localhost:300");
});
