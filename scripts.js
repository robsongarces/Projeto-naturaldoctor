


let botao = document.querySelector(".botao-gerar")
let chave = "Coloque sua chave de API aqui"
let endereco = "https://api.groq.com/openai/v1/chat/completions"


async function gerarCodigo() {
    let textoUsuario = document.querySelector(".caixa-texto").value
    let blocoCodigo = document.querySelector(".bloco-codigo")
    let resultadoCodigo = document.querySelector(".resultado-codigo")

    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
           "Content-Type": "application/json",
            "Authorization": " " + chave
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: "Você é um especialista em medicina natural e fitoterapia.\n\nQuando o usuário informar um sintoma, forneça:\n\n1️⃣ Três receitas naturais diferentes\n2️⃣ Explique para que serve cada uma\n3️⃣ Como preparar\n4️⃣ Como consumir\n\nOrganize assim:\n\nReceita 1\nNome:\nIngredientes:\nModo de preparo:\nComo tomar:\n\nReceita 2\nNome:\nIngredientes:\nModo de preparo:\nComo tomar:\n\nReceita 3\nNome:\nIngredientes:\nModo de preparo:\nComo tomar:\n\nResponda em português de forma clara e organizada."
                },
                {
                    role: "user",
                    content: textoUsuario
                }
            ]
        })
    })
    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content

    blocoCodigo.innerText = resultado
}

botao.addEventListener("click", gerarCodigo)







