require('dotenv').config(); // Carrega o arquivo .env

const { Client } = require('pg'); // Importa o conector

const db = new Client({ // Configura o cliente
    connectionString: process.env.DATABASE_URL // Lê a conexão
}); // Encerra a configuração

async function executar() { // Define a função assíncrona
    try { // Inicia o tratamento de erros
        await db.connect(); // Abre a conexão
        const sql = 'SELECT l.titulo, l.ano, a.nome AS autor' + // Colunas
            ' FROM livros l' + // Tabela de livros
            ' INNER JOIN autores a ON l.id_autor = a.id_autor' + // Relação
            ' ORDER BY l.id_livro'; // Ordenação
        const resultado = await db.query(sql); // Executa o JOIN
        const livros = resultado.rows; // Guarda o array
        for (const livro of livros) { // Percorre os livros
            console.log(`${livro.titulo} - ${livro.autor}`); // Exibe
        } // Encerra a repetição
        console.log('Total de livros:', livros.length); // Conta
    } catch (erro) { // Captura falhas
        console.error(erro.message); // Exibe o erro
        process.exitCode = 1; // Sinaliza falha na execução
    } finally { // Executa ao final
        await db.end(); // Fecha a conexão
    } // Encerra o bloco
} // Encerra a função

executar(); // Inicia o programa