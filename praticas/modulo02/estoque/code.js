require('dotenv').config(); // Lê o arquivo .env

const { Client } = require('pg'); // Importa o cliente

const client = new Client({ // Configura a conexão
    host: process.env.DB_HOST, // Servidor
    port: Number(process.env.DB_PORT), // Porta
    user: process.env.DB_USER, // Usuário
    password: process.env.DB_PASSWORD, // Senha
    database: process.env.DB_DATABASE // Banco
}); // Finaliza a configuração

async function executar() { // Função assíncrona
    await client.connect(); // Abre a conexão
    try { // Inicia as operações
        console.log('Banco conectado com sucesso!'); // Confirma
        // INSIRA OS NOVOS BLOCOS AQUI
        await client.query(` -- Envia SQL ao banco
            CREATE TABLE IF NOT EXISTS produtos ( -- Cria tabela
            id_produto SERIAL PRIMARY KEY, -- Identificador
            nome VARCHAR(100) NOT NULL, -- Nome obrigatório
            categoria VARCHAR(50) NOT NULL, -- Categoria
            preco NUMERIC(10,2) NOT NULL CHECK (preco > 0),
            estoque INTEGER NOT NULL DEFAULT 0 CHECK (estoque >= 0)
            ); -- Fim da definição
        `); // Aguarda a criação
        console.log('Tabela produtos criada!'); // Confirma
        
        await client.query(` -- Envia o cadastro
            INSERT INTO produtos (nome, categoria, preco, estoque)
            VALUES -- Dados de cada produto
            ('Mouse', 'Perifericos', 50.00, 20),
            ('Teclado', 'Perifericos', 120.00, 10),
            ('Monitor', 'Video', 800.00, 5),
            ('SSD', 'Armazenamento', 250.00, 8),
            ('Cabo HDMI', 'Acessorios', 30.00, 15);
        `); // Aguarda a inserção
        console.log('Produtos cadastrados!'); // Confirma
    
        const resultado = await client.query( // Consulta os dados
            'SELECT * FROM produtos ORDER BY id_produto'
        ); // Aguarda a resposta
        console.table(resultado.rows); // Mostra os registros
    
        const filtro = await client.query(` -- Consulta filtrada
            SELECT nome, preco -- Escolhe as colunas
            FROM produtos -- Define a tabela
            WHERE preco > 100 -- Filtra preços
            ORDER BY preco DESC; -- Ordena do maior ao menor
        `); // Aguarda a consulta
        console.table(filtro.rows); // Exibe o resultado
    
        await client.query(` -- Envia a atualização
            UPDATE produtos -- Tabela que será alterada
            SET estoque = estoque + 10 -- Soma dez unidades
            WHERE id_produto = 1; -- Seleciona o produto
        `); // Aguarda a alteração

        const atualizado = await client.query(` -- Consulta
            SELECT nome, estoque FROM produtos
            WHERE id_produto = 1; -- Mesmo identificador
        `); // Aguarda a resposta
        console.table(atualizado.rows); // Mostra o novo estoque
    
        await client.query(` -- Envia a exclusão
            DELETE FROM produtos -- Define a tabela
            WHERE id_produto = 5; -- Seleciona apenas o Cabo HDMI
        `); // Aguarda a exclusão
        const restantes = await client.query( // Consulta final
            'SELECT * FROM produtos ORDER BY id_produto'
        ); // Aguarda a resposta
        console.table(restantes.rows); // Mostra os restantes
    
        const resumo = await client.query(` -- Calcula indicadores
            SELECT
            COUNT(*) AS total_produtos, -- Conta registros
            SUM(estoque) AS total_unidades, -- Soma unidades
            SUM(preco * estoque) AS valor_total, -- Valor total
            ROUND(AVG(preco), 2) AS preco_medio, -- Média
            MIN(preco) AS menor_preco, -- Menor preço
            MAX(preco) AS maior_preco -- Maior preço
            FROM produtos; -- Tabela consultada
        `); // Aguarda os cálculos
        console.table(resumo.rows); // Exibe indicadores
    
        const categorias = await client.query(` -- Agrupa dados
            SELECT categoria, -- Coluna de agrupamento
            COUNT(*) AS total_produtos, -- Conta por categoria
            SUM(estoque) AS total_unidades -- Soma por categoria
            FROM produtos -- Tabela consultada
            GROUP BY categoria -- Forma os grupos
            ORDER BY categoria; -- Ordena os grupos
        `); // Aguarda o resultado
        console.table(categorias.rows); // Exibe os grupos
    
        try { // Inicia o teste de integridade
            await client.query(` -- Tenta inserir dado inválido
                INSERT INTO produtos (nome, categoria, preco, estoque)
                VALUES ('Produto Teste', 'Teste', -50, 10);
            `); // Aguarda a resposta
        } catch (erro) { // Captura a rejeição do banco
            console.log('Cadastro rejeitado:', erro.message); // Mostra erro
        } // Finaliza o teste

        
    } finally { // Executa mesmo se houver erro
        await client.end(); // Fecha a conexão
    } // Fim do finally
} // Fim da função

executar().catch(console.error); // Executa e mostra erros