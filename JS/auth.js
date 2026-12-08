const formCadastro = document.getElementById("formCadastro");

// Cria uma variavel para receber a URL da Requisição API
const API_URL = "http://localhost:3000";

// use localhost para desenvolvimento local
// use link do Render para  produção / quando públicar o site

if(formCadastro){
    formCadastro.addEventListener("submit", async function(evento){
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
    formLogin.addEventListener("submit", async function(event){
        event.preventDefault(); // Cancela o recarregamento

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


try{
    // Envia os dados para o servidor via POST
    const resposta = await fetch(`${API_URL}/login`,{
        method: "POST",
        headers: {"Content-type":"application/json"},
        credentials: "include", // Necessario para os cookies da sessão fincionar
        body: JSON.stringify({email,senha})
    });
    //Lê a resposta do servidor como objeto JS
    const dados = await resposta.json();

    // Exibe a mensagem de sucesso ou erro retornada pela API
    mensagem.textContent = dados.mensagem || dados.erro

    // Login OK -> redireciona para a pagina de cursos
    if(resposta.ok){
        window.location.href("../PAGES/cursos")
    }

} catch(erro){
    console.log(erro); //aparece no terminal para o dev
    mensagem.textContent="Erro ao conectar ao servidor!"
    //aparece no paragrafo para o ususario
}
}