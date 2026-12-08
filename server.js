// 1 - Importa o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// 3 - Importa a conexao com o banco de dados
const db = 

// 3 - Cria o SERVIDOR  (como ligar um PC)
const app = express();

// 4 - Ativa o CORS  - libera a comunicação 
//      entre front-end e back-end
app.use(cors());

// 5 - Ativa o leitor de JSON 
//   - permite entender os dados recebidos
// sem isso, o servidor não consegue ler o que o form envia
app.use(express.json());

// 6 - Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato, 
// essa função executa 
app.post("/contato",(req,res) => {
    // 7 - req-body contém os 
    // dados enviados pelo form (nome,email,mensagem)
    console.log(req.body);   
        // Mostra os dados no terminal pra você ver
    
    // 8 - Envia uma resposta de volta para o navegador
    res.send("Mensagem recebida com sucesso!");
    });
    
app.post("/cadastro",(req,res) => {
    try{
       // const nome = req.body.nome
       // const email = req.body.email
       // const senha = req.body.senha

        const {nome,email,senha} = req.body // forma destruturada JS

        if(!nome || !email || !senha){
            return res.status(400).json({erro:"Preencha todos os campos"})
        }
        // Crio um array[rows] e guardo dentro o resultado do select
        const [rows] =

     } catch(erro)
     // Retorna 500 se o servidor não conseguir cadastrar
     console.error(erro); // aparece no terminal pro dev
     res.status(500).json({erro: "Erro ao cadastrar usuário"})


})    

app.post("/login",(req,res) => {
    
})  

    // 9 - Inicia o servidor na porta 3000
    // Depois disso, o servidor fica "ouvindo" por novas mensagens
    app.listen(3000, ()=>{
        console.log("Sevidor rodando em http://localhost:3000");
    });