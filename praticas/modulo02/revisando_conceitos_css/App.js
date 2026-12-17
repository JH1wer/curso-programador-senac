const form = document.querySelector('#formulario'); // Busca o formulário 
const livro = document.querySelector('#livro'); // Busca o título 
const autor = document.querySelector('#autor'); // Busca o autor 
const tabela = document.querySelector('#catalogo'); // Busca a tabela 
const msg = document.querySelector('#mensagem'); // Busca o aviso 

const tbody = document.querySelector("#my-table tbody");
const template = document.querySelector("#cattemplate");

const dados = [
  { autor: "Machado de Assis", livro: "Dom Casmurro" },
  { autor: "Clarice Lispector", livro: "A Hora da Estrela" }
];

function renderizar_catalogo(lista) {
    const fragmento = document.createDocumentFragment();
    lista.forEach(item => {
        const clone = template.content.cloneNode(true);

        clone.querySelector(".autor").textContent = item.autor;
        clone.querySelector(".livro").textContent = item.livro;

        fragmento.appendChild(clone);
    });

    tbody.appendChild(fragmento);
}

function add_new_catalog_item(autor, livro) {
    // <tr><td>{{ AUTOR }}</td><td>{{ LIVRO }}</td></tr>
    dados.push({ autor: autor, livro: livro });
    renderizar_catalogo(dados);
}

form.addEventListener('submit', (evento) => { // Ao enviar o formulário 
    evento.preventDefault(); // Impede recarregar a página 
    const titulo = livro.value.trim(); // Lê e limpa o título 
    const nome = autor.value.trim(); // Lê e limpa o autor 
    if (!titulo || !nome) { // Verifica campos vazios 
        msg.textContent = 'Preencha os dois campos.'; // Exibe aviso 
        return; // Interrompe o cadastro 
    } // Encerra a condição 
    const linha = tabela.insertRow(); // Cria uma linha 
    linha.insertCell().textContent = titulo; // Insere o título 
    linha.insertCell().textContent = nome; // Insere o autor 
    msg.textContent = 'Livro cadastrado com sucesso!'; // Confirma 
    form.reset(); // Limpa os campos 

    add_new_catalog_item(autor, livro);
});

renderizar_catalogo(dados);