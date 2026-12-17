require('dotenv').config(); // Carrega o arquivo .env

const { Client } = require('pg'); // Importa o conector

const db = new Client({ // Configura o cliente
    connectionString: process.env.DATABASE_URL // Lê a conexão
}); // Encerra a configuração

async function executar() { // Define a função assíncrona
    try { // Inicia o tratamento de erros
        await db.connect(); // Abre a conexão
        const sql = 'SELECT * FROM livros ORDER BY id_livro'; // SQL
        const resultado = await db.query(sql); // Consulta o banco
        console.table(resultado.rows); // Exibe os registros
    } catch (erro) { // Captura falhas
        console.error(erro.message); // Exibe o erro
        process.exitCode = 1; // Sinaliza falha na execução
    } finally { // Executa ao final
        await db.end(); // Fecha a conexão
    } // Encerra o bloco
} // Encerra a função

executar(); // Inicia o programa