CREATE TABLE IF NOT EXISTS autores ( -- Cria autores
    id_autor SERIAL PRIMARY KEY, -- Identificador automático
    nome VARCHAR(100) NOT NULL UNIQUE, -- Nome único
    nacionalidade VARCHAR(50) -- Nacionalidade
); -- Encerra a tabela

CREATE TABLE IF NOT EXISTS livros ( -- Cria livros
    id_livro SERIAL PRIMARY KEY, -- Identificador automático
    titulo VARCHAR(200) NOT NULL, -- Título obrigatório
    ano INTEGER, -- Ano de publicação
    id_autor INTEGER NOT NULL REFERENCES autores(id_autor), -- FK
    UNIQUE (titulo, id_autor) -- Evita livros duplicados
); -- Encerra a tabela

INSERT INTO autores (nome, nacionalidade) VALUES
    ('Machado de Assis', 'Brasileira'),
    ('Clarice Lispector', 'Brasileira')
    ON CONFLICT (nome) DO NOTHING; -- Evita duplicatas

INSERT INTO livros (titulo, ano, id_autor)
    SELECT 'Dom Casmurro', 1899, id_autor FROM autores
    WHERE nome = 'Machado de Assis'
    ON CONFLICT (titulo, id_autor) DO NOTHING;

INSERT INTO livros (titulo, ano, id_autor)
    SELECT 'A Hora da Estrela', 1977, id_autor FROM autores
    WHERE nome = 'Clarice Lispector'
    ON CONFLICT (titulo, id_autor) DO NOTHING;

SELECT * FROM autores ORDER BY id_autor; -- Confere autores

SELECT * FROM livros ORDER BY id_livro; -- Confere livros