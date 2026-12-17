

commands="criar cadastrar listar relacionar filtrar atualizar excluir resumo agrupar testar"

for arg in $commands; do
    echo executando node code.js com arg: $arg
    node code.js $arg
done