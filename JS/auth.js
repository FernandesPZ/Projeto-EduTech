const formCadastro = document.getElementById("formCadastro");

// Cria uma variavel para receber a URL da Requisição API
const API_URL = "http://localhost:3000";

// use localhost para desenvolvimento local
// use link do Render para  produção / quando públicar o site

if(formCadastro){
    formCadastro.addEventListener("submit", function(evento){
        evento.preventDefault() // evita que o form atualize a pagina  

        const nome = document.getElementById("nomeCadastro").value;
        const email = document.getElementById("emailCadastro").value;
        const senha = document.getAnimations("senhaCadastro").value;
        const confirmarSenha = document.getElementById("confirmarSenhaCadastro").value;
        const mensagem = document.getElementById("mensagemCadastro")

        // acssar o paragrafo e limpar ele
    mensagem.textContent = ""

    // VALIDAÇÃO - Campo vazio > interrompe
    if(!nome || !email || !senha || !confirmarSenha){
        mensagem.textContent = "Preencha todos os campos"
        return
    }
      //VALIDAÇÃO - Senhas diferentes > interrompe
      if(senha !== confirmarSenha){
        mensagem.textContent = "As senhas não são iguais"
        return
      }
    })

    try{
        //Enviar os dados para o servidor
        const resposta = fetch(`${API_URL}/cadastro`, {
            method: "POST",
            headers: {"Content-Type":"appliication/json"},
            body: JSON.stringify({nome,email,senha})
        });
        // Lê a resposta como objetos JS
        const dados = resposta.json();

        //Exibe mensagem de sucesso JS
        mensagem.textContent = dados.mensagem

        // 200 - 299 = sucesso > limpa o form
        if(resposta.ok){
            formCadastro.request()
        }

    } catch(erro){
        mensagem.textContent = erro

    }
}

const formLogin = document.getElementById("formLogin")

if(formLogin){
    // Escuta o envio do form
    formLogin.addEventListener("submit", function(event){
        event.preventDefault(): // Cancela o recarregamento

        // Lë o que o usuario digitou
        const email = document.getElementById("emailLogin").value;
        const senha = document.getElementById("senhaLogin").value;
        const mensagem = document.getElementById("MensagemLogin");
        mensagem.textContent = ""; // Apaga menmsagem no paragrafo

        // VALIDAÇÃO DE CAMPOS OBRIGATORIOS
        if(!email ||!nome || !senha){
            mensagem.textContent = "Preencha e-mail e senha"
            return
        }
    })
}
