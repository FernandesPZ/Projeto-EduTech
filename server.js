// 1 - Importa o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// 3 - importa a conexao com o banco de dados
const db = require("db.js");

// 4 - importar o session que permite gerenciar sessoes de usuario
const session = require("express-session");

// 5 - importa o bcryptjs - para cripitografar e comparar senhas 
const bcrypt = require("bcryptjs");

// 6 - Cria o SERVIDOR  (como ligar um PC)
const app = express();

// 7 - Ativa o CORS  - libera a comunicação 
//      entre front-end e back-end
app.use(cors());

// 8 - Ativa o leitor de JSON 
//   - permite entender os dados recebidos
// sem isso, o servidor não consegue ler o que o form envia
app.use(express.json());

// 9 - Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato, 
// essa função executa 
app.post("/contato",(req,res) => {
    // 10 - req-body contém os 
    // dados enviados pelo form (nome,email,mensagem)
    console.log(req.body);   
        // Mostra os dados no terminal pra você ver
    
    // 11 - Envia uma resposta de volta para o navegador
    res.send("Mensagem recebida com sucesso!");
    }); 

    app.post("/contato",(req,res) => {
        // 7 - req-body contem os dados enviados pelo form (nome,email,mensagem)
        console.log(req.body);
        // Mostra os dados no terminal pra voce ver

    });
    app.post("/cadastro", async (req,res) =>{
        try {
            //const nome = req.body.nome
            //const email = req.body.email
            //const senha = req.body.senha

            const{nome,email,senha} = req.body // forma destretuturada JS

             if(!nome || !email || !senha ){
                return res.status(400).json({erro:"preencha para todos os campos"})
             }

             // crio um array[rows] e guardo dentro o resultado do select
             const [rows] = db.execute("SELECT id FROM tb_usuarios WHERE email=?",[email])
             // busca-se se o email existe no banco e retorna o id 
             if(rows.length>0){
                return res.status(409).json({eroo:"e-mail já cadastrado"})
             }

             //   criptografa a senha e guarda dentro da variavel
             const senhaHash = await bcrypt.Hash(senha,10);
             // gera um hash da senha com custo 10(mais seguro)

             await db.execute("INSERT INTO tb_usuarios(nome,email,senha) VALUES(?,?,?)",[nome,email,senhaHash])
             // subistitui os ? pelos valores reias vindo do from
            
             res.status( 201).json({mensagem:"cadastro realizado com sucesso"})
             // retorna 201 (criado com sucesso)

        } catch (error){
            // retorna 500 se o servidor nao conseguir cadastrar 
            console.error(erro); // aparece no terminal pro dev
            res.status(500).json({erro: "erro ao cadastrar usuario!"})
        }

    })
    // aponta para login.html
    app.post("/login", async(req,res)  =>{
        try{
            const email = req.body.email
            const senha = req.body.senha

            if(!email || !senha){
                return res.status(400).json({mensagem: "Preencha todos os campos"})
            }
            // Cria um array[rows] e guardo dentro o select
            
            const [rows] =
            await db.execute("SELECT id,nome,email,senha FROM tb_usuarios WHERE email=?",[email]) 
            // Busca se o email existe no banco e retorna o ID
            if(rows.length == 0){
                // retorna se nãao achar o usuário com esse email
                return res.status(401).json({erro: "Usuário não encontrado"});
            };

            const usuario = rows[0] // pega o primeiro(e único) resultado da consulta SQL

            // descriptografar a senha e guarda dentro de uma variavel
            const senhaCorreta = await bcrypt.compare(senha,usuario.senha)
            // compara a senha digitada no form com a senha hash salva no banco (true/false)

            if(!senhaCorreta){
                // senha hash for diferente da senha digitada = false
                return res.status(401).json({erro: "Senha inválida!"})
            }

            req.session.usuario = {
                // Cria a sessao do servidor com os dados do ususario
                id : usuario.id, //ID interno do usuario
                nome : usuario.nome, // nome para exibir na interface
                email : usuario.email // email para  referencia futura
            }
            res.status(200).json({mensagem: "Login realizado com sucesso!"})
            // status 200 -> sucesso!

        } catch(erro){
            console.error(erro); // aparece no terminal
            res.status(500).json({erro: "Erro ao fazer o login"})
        }

    })


    // 9 - Inicia o servidor na porta 3000
    // Depois disso, o servidor fica "ouvindo" por novas mensagens
    app.listen(3000, ()=>{
        console.log("Sevidor rodando em http://localhost:3000");
    });