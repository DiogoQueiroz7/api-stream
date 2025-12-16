const API_KEY = "trilogy"; 

const btn = document.getElementById('btnPesquisar');
const input = document.getElementById('filmeInput');
const divResultado = document.getElementById('resultado');

btn.addEventListener('click', () => {
    let termo = input.value;
    if(termo) buscarFilme(termo);
});

async function buscarFilme(nome) {
    divResultado.innerHTML = "";
    try {
        const url = `https://www.omdbapi.com/?t=${encodeURIComponent(nome)}&apikey=${API_KEY}`;
        const response = await fetch(url);

        if(!response.ok) throw new Error("Erro na requisição");

        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let textoFinal = "";

        while(true) {
            const { done, value } = await reader.read();

            if (done) break;

            let pedaco = decoder.decode(value, { stream: true });
            
            console.log("Pedaco recebido:", pedaco);
            
            textoFinal += pedaco;
        }
        
        let dados = JSON.parse(textoFinal);
        mostrarDados(dados);

    } catch (e) {
        console.error(e);
        divResultado.innerText = "Erro ao buscar filme.";
    }
}

function mostrarDados(dados) {
    if(dados.Response === "False") {
        divResultado.innerText = "Filme não encontrado.";
        return;
    }

    divResultado.innerHTML = `
        <h4>${dados.Title} (${dados.Year})</h4>
        <p><strong>Diretor:</strong> ${dados.Director}</p>
        <p>${dados.Plot}</p>
        <img src="${dados.Poster}" alt="Poster">
    `;
}