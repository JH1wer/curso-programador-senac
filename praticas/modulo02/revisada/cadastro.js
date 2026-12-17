require('dotenv').config(); // Carrega o arquivo .env
const { Client } = require('pg'); // Importa o conector
const db = new Client({ // Configura o cliente
connectionString: process.env.DATABASE_URL // Lê a conexão
}); // Encerra a configuração
async function executar() { // Define a função assíncrona
    try { // Inicia o tratamento de erros
        await db.connect(); // Abre a conexão
        
        const titulo = 'Quincas Borba'; // Título do livro
        const ano = 1891; // Ano de publicação
        const autor = 'Machado de Assis'; // Nome do autor
        if (!titulo.trim() || !Number.isInteger(ano) || ano <= 0) { // Valida
            console.log('Dados inválidos'); // Informa a falha
            return; // Interrompe o cadastro
        } // Fecha a condição

        const busca = await db.query( // Busca o autor
            'SELECT id_autor FROM autores WHERE nome = $1', // SQL
            [autor] // Parâmetro da busca
        ); // Recebe o resultado
    
        if (busca.rows.length === 0) { // Verifica se existe
            console.log('Autor não encontrado'); // Informa a falha
            return; // Interrompe o cadastro
        } // Fecha a condição

        const idAutor = busca.rows[0].id_autor; // Obtém o ID
        
        const sql = 'INSERT INTO livros (titulo, ano, id_autor)' + // SQL
            ' VALUES ($1, $2, $3)' + // Marcadores dos parâmetros
            ' ON CONFLICT (titulo, id_autor) DO NOTHING' + // Evita duplicata
            ' RETURNING id_livro, titulo'; // Retorna o cadastro
        
        const resultado = await db.query(sql, [titulo, ano, idAutor]); // Insere
        if (resultado.rowCount === 0) { // Verifica duplicata
            console.log('Livro já cadastrado'); // Informa o resultado
        } else { // Se inseriu
            console.table(resultado.rows); // Mostra o novo livro
        } // Fecha a condição
    } catch (erro) { // Captura falhas
        console.error(erro.message); // Exibe o erro
        process.exitCode = 1; // Sinaliza falha na execução
    } finally { // Executa ao final
        await db.end(); // Fecha a conexão
    } // Encerra o bloco
} // Encerra a função

executar(); // Inicia o programa