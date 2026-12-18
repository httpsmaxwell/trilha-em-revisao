export const pilots = {
  'aula-0925': {
    slug: 'tipos-de-analise',
    area: 'Pensamento analítico',
    title: 'Tipos de análise',
    description: 'Transforme uma pergunta de negócio em uma análise descritiva, diagnóstica, preditiva ou prescritiva.',
    alt: 'Mesa de cafeteria com café, recibos e materiais de anotação.',
    content: `<h2>Uma pergunta por vez</h2><p>Imagine que você acompanha as vendas de uma cafeteria. A receita de segunda-feira caiu de R$ 1.200 para R$ 900 em relação à segunda anterior. Esse resultado abre quatro perguntas diferentes.</p>
<div class="analysis-steps"><section><h3>Descritiva · O que aconteceu?</h3><p>A receita caiu R$ 300, ou 25%. Compare o mesmo dia da semana e mantenha o mesmo recorte de lojas e canais.</p></section><section><h3>Diagnóstica · O que ajuda a explicar a queda?</h3><p>Separe volume de pedidos e ticket médio. Se o ticket ficou estável e houve menos pedidos, compare horários, canais e categorias para investigar onde a diferença se concentrou.</p></section><section><h3>Preditiva · O que pode acontecer?</h3><p>Use o histórico de segundas-feiras comparáveis para estimar pedidos na próxima semana. Considere feriados, promoções e outras diferenças que podem mudar a previsão.</p></section><section><h3>Prescritiva · Qual ação faz sentido?</h3><p>Compare ações possíveis, como testar uma oferta à tarde, considerando margem, custo e capacidade. Defina uma métrica para avaliar o teste.</p></section></div>
<h2>Do problema à métrica</h2><p>Defina o recorte antes de abrir a planilha. Para investigar a queda, anote a pergunta, quais lojas e períodos entram, a métrica e uma hipótese que possa ser verificada. Um padrão nos dados pode orientar a próxima investigação. Para atribuir causa, procure evidência adicional.</p>
<h2>Exemplo comentado</h2><p>A receita passou de R$ 1.200 com 60 pedidos para R$ 900 com 45 pedidos. Dividindo a receita pela quantidade, o ticket médio foi R$ 20 nos dois dias. A diferença observada vem do volume. Para investigar a queda, o próximo passo seria comparar os pedidos por faixa de horário.</p>`,
    references: 'Slide Tipos de Análises, gravação da aula de 25/09 e roteiro Perguntas de Negócios (R14–R16 no relatório do Muse). O caso da cafeteria desta página usa números fictícios.',
  },
  'aula-1216': {
    slug: 'relacionamentos-e-joins',
    area: 'SQL',
    title: 'Relacionamentos e JOINs',
    description: 'Relacione tabelas, escolha o JOIN adequado e preveja quais registros entram no resultado.',
    alt: 'Cartões lado a lado ligados por fios, com um cartão sem par.',
    content: `<h2>Comece pela chave</h2><p>Em um catálogo, <code>Produtos.id</code> identifica um produto. Em <code>Vendas</code>, <code>produto_id</code> aponta para esse identificador. Um produto pode aparecer em várias vendas, por isso encontrar dois registros para o mesmo produto pode ser o resultado esperado.</p>
<div class="data-pair"><table><caption>Produtos</caption><thead><tr><th scope="col">id</th><th scope="col">nome</th></tr></thead><tbody><tr><td>1</td><td>Café</td></tr><tr><td>2</td><td>Chá</td></tr></tbody></table><table><caption>Vendas</caption><thead><tr><th scope="col">id</th><th scope="col">produto_id</th><th scope="col">valor</th></tr></thead><tbody><tr><td>10</td><td>1</td><td>12</td></tr><tr><td>11</td><td>1</td><td>18</td></tr></tbody></table></div>
<h2>Escolha quais linhas manter</h2><ul><li><code>INNER JOIN</code> retorna as combinações com correspondência nos dois lados.</li><li><code>LEFT JOIN</code> também mantém os registros da esquerda sem par, preenchendo as colunas da direita com <code>NULL</code>.</li><li><code>RIGHT JOIN</code> mantém os registros da direita sem par. <code>FULL JOIN</code> mantém os registros sem par de ambos os lados.</li></ul>
<pre><code>SELECT p.nome, v.id AS venda_id, v.valor
FROM Produtos AS p
LEFT JOIN Vendas AS v ON v.produto_id = p.id
ORDER BY p.id, v.id;</code></pre>
<table><caption>Resultado do LEFT JOIN</caption><thead><tr><th scope="col">nome</th><th scope="col">venda_id</th><th scope="col">valor</th></tr></thead><tbody><tr><td>Café</td><td>10</td><td>12</td></tr><tr><td>Café</td><td>11</td><td>18</td></tr><tr><td>Chá</td><td>NULL</td><td>NULL</td></tr></tbody></table>
<h2>Confira o nível de detalhe</h2><p>O resultado tem uma linha para cada venda de Café e uma linha para Chá sem venda. Para obter uma linha por produto, agrupe pela chave e pelo nome do produto. Nesse exemplo, <code>COUNT(v.id)</code> conta zero vendas para Chá. <code>COUNT(*)</code> conta a linha que o <code>LEFT JOIN</code> preservou.</p>
<h2>Exemplo comentado</h2><p>Para listar produtos sem venda, acrescente <code>WHERE v.id IS NULL</code> antes de <code>ORDER BY</code>. A consulta retorna Chá. O identificador de uma venda existente tem valor, então o filtro seleciona a linha preservada sem venda correspondente.</p>`,
    references: 'Slide Relacionamentos e JOINs (R86 no relatório do Muse). As tabelas e os dados desta página são autorais.',
  },
};
