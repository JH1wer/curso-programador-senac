const { Client } = require("pg"); // Importa o cliente

const db = new Client({ // Configura a conexão
    host: "127.0.0.1", // Servidor no Codespace
    port: 5432, // Porta do PostgreSQL
    user: "postgres", // Usuário do banco
    password: "postgres", // Senha do terminal
    database: "mydb" // Banco escolhido
}); // Finaliza a configuração'

async function main() { // Função assíncrona
    try { // Tenta executar a operação
        await db.connect(); // Abre a conexão

        const nome = "Webcam"; // Nome do novo produto
        const preco = 199.90; // Preço unitário
        const estoque = 6; // Quantidade inicial
        await db.query( // Envia o cadastro ao banco
            "INSERT INTO produtos (nome, preco, estoque) " +
            "VALUES ($1, $2, $3)", // SQL com parâmetros
            [nome, preco, estoque] // Valores dos parâmetros
        ); // Finaliza o cadastro

        const r = await db.query( // Envia SQL ao banco
            "SELECT * FROM produtos ORDER BY id" // Consulta
        ); // Recebe o resultado
        console.table(r.rows); // Mostra os registros
    } catch (erro) { // Captura falhas
        console.error(erro.message); // Exibe a mensagem
    } finally { // Executa ao finalizar
        await db.end(); // Fecha a conexão
    } // Encerra o tratamento
} // Encerra a função

main(); // Inicia o programa