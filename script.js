const TOP = ["DML Básico", "SELECT, Filtros e Ordenação", "JOIN e Produto Cartesiano", "INSERT com SELECT", "Funções SQL", "Agregadas, GROUP BY e HAVING", "Índices no MySQL", "Functions e Stored Procedures", "Triggers", "TCL e ACID"];
const LV = ["Fácil", "Médio", "Difícil"];
const Q = [
    [0, 0, "Qual o efeito de <code>UPDATE produtos SET preco = 0;</code> (Safe Update Mode desativado)?", ["Erro de sintaxe por falta de WHERE", "Só o primeiro registro é alterado", "Todas as linhas da tabela recebem preco = 0", "Nenhuma linha é afetada"], 2, "Sem WHERE, UPDATE e DELETE afetam todas as linhas da tabela."],
    [0, 1, "Escreva, em dois comandos, a inserção de (1,'Eletrônicos') e (2,'Periféricos') em categorias(id, nome) e a exclusão da categoria de id 2.", null, "INSERT INTO categorias (id, nome) VALUES (1,'Eletrônicos'),(2,'Periféricos'); DELETE FROM categorias WHERE id = 2;", "Um único INSERT aceita várias tuplas em VALUES; o DELETE precisa do WHERE para remover apenas a categoria 2."],
    [1, 0, "Qual cláusula lista clientes sem e-mail cadastrado?", ["WHERE email = NULL", "WHERE email IS NULL", "WHERE email == 'NULL'", "WHERE NOT email"], 1, "Comparações com NULL exigem IS NULL ou IS NOT NULL."],
    [1, 1, "Qual nome NÃO é retornado por <code>LIKE '_a%'</code>?", ["Carlos", "Maria", "Ana", "Paula"], 2, "'_a%' exige exatamente um caractere antes do 'a'. Em 'Ana' a segunda letra é 'n'."],
    [2, 0, "professores tem 4 linhas e disciplinas tem 5. Quantas linhas retorna <code>SELECT * FROM professores, disciplinas;</code>?", ["9", "20 (produto cartesiano)", "4", "0"], 1, "Sem condição de ligação ocorre o produto cartesiano: N × M = 4 × 5 = 20."],
    [2, 1, "Em um LEFT JOIN de usuarios com pedidos, o que aparece nas colunas de pedidos para um usuário sem compras?", ["0", "'Vazio'", "NULL", "A linha some"], 2, "O LEFT JOIN mantém todas as linhas da esquerda e preenche com NULL as colunas da direita sem correspondência."],
    [3, 1, "<code>INSERT INTO inscricoes (pessoa_id, evento_id) SELECT evento_id, pessoa_id FROM pre_inscricoes;</code> Qual o problema?", ["Erro de sintaxe", "O mapeamento é posicional: os valores ficam invertidos", "O MySQL corrige pelo nome das colunas", "Só a primeira linha é inserida"], 1, "As colunas do SELECT são mapeadas por posição, não por nome."],
    [3, 2, "Como evitar duplicidade ao executar INSERT ... SELECT mais de uma vez?", ["ORDER BY e LIMIT 1", "NOT EXISTS no SELECT e/ou restrição UNIQUE no destino", "REPLACE INTO sem filtros", "GROUP BY no destino"], 1, "NOT EXISTS filtra o que já existe e UNIQUE impede duplicatas no destino."],
    [4, 0, "Qual consulta devolve os estados (uf) sem repetição, em maiúsculas?", ["SELECT UNIQUE UPPER(uf) FROM clientes;", "SELECT DISTINCT UPPER(uf) FROM clientes;", "SELECT LOWER(DISTINCT uf) FROM clientes;", "SELECT DISTINCT(uf) UPPER FROM clientes;"], 1, "DISTINCT elimina duplicidades e UPPER converte para maiúsculas."],
    [4, 1, "Para nota = 7.89, quais os resultados de ROUND(nota,1) e TRUNCATE(nota,1)?", ["7.9 e 7.8", "7.8 e 7.9", "7.9 e 7.9", "8.0 e 7.8"], 0, "ROUND arredonda (7.9); TRUNCATE apenas corta as casas (7.8)."],
    [5, 1, "Com 10 funcionários, 2 com comissao NULL, qual o retorno de <code>SELECT COUNT(*), COUNT(comissao)</code>?", ["10 e 10", "8 e 8", "10 e 8", "8 e 10"], 2, "COUNT(*) conta todas as linhas; COUNT(coluna) ignora NULL."],
    [5, 2, "Escreva a consulta em vendas(id, vendedor, valor) que mostre cada vendedor, o total (alias total_vendido) e a quantidade de vendas, apenas para total superior a 10000.", null, "SELECT vendedor, SUM(valor) AS total_vendido, COUNT(*) AS qtd_vendas FROM vendas GROUP BY vendedor HAVING SUM(valor) > 10000;", "O filtro sobre o resultado de uma agregação vai em HAVING; WHERE não aceita funções agregadas."],
    [6, 1, "Dado o índice <code>(id_cliente, data_pedido)</code>, qual consulta aproveita melhor o índice (prefixo à esquerda)?", ["WHERE data_pedido = '2026-05-10'", "WHERE id_cliente = 17 AND data_pedido >= '2026-01-01'", "WHERE MONTH(data_pedido) = 5", "WHERE total > 500"], 1, "A busca precisa começar pela primeira coluna do índice composto."],
    [6, 2, "Um EXPLAIN mostra <code>type: ALL</code> e <code>key: NULL</code>. O que significa?", ["Todos os índices foram usados", "Varredura completa da tabela, sem índice", "O índice está corrompido", "Eficiência máxima (const)"], 1, "type ALL com key NULL é Full Table Scan."],
    [7, 0, "Qual a diferença correta entre Function e Procedure?", ["Function usa CALL; Procedure vai no SELECT", "Function retorna um valor via RETURN e pode ser usada em SELECT; Procedure é chamada com CALL", "Só Function aceita parâmetros", "Só Procedure usa BEGIN...END"], 1, "Function retorna um único valor; Procedure executa ações e é invocada por CALL."],
    [7, 1, "Por que usar DELIMITER $$ antes de criar uma rotina?", ["Para criptografar o código", "Para evitar que o ; interno do BEGIN...END encerre o CREATE prematuramente", "Para indicar valores monetários", "Para ativar transação automática"], 1, "Troca temporariamente o delimitador de fim de instrução do cliente."],
    [8, 1, "Em uma trigger AFTER DELETE, o que está disponível?", ["OLD e NEW com os mesmos dados", "Apenas OLD (linha removida); NEW é indefinido", "NEW guarda o valor antigo", "OLD e NEW só sem FOR EACH ROW"], 1, "No DELETE não existe linha nova, só a que está sendo removida (OLD)."],
    [8, 2, "Qual combinação é mais adequada para auditar o salário antigo e o novo em log_salarios?", ["BEFORE INSERT", "AFTER DELETE", "AFTER UPDATE", "BEFORE DELETE"], 2, "No UPDATE, OLD e NEW trazem o valor anterior e o atualizado."],
    [9, 0, "Qual propriedade ACID garante o 'tudo ou nada' quando a energia cai após o débito e antes do COMMIT?", ["Isolamento", "Durabilidade", "Atomicidade", "Consistência"], 2, "Atomicidade: a transação é executada por completo ou desfeita por completo."],
    [9, 2, "START TRANSACTION; INSERT Pedro; SAVEPOINT p1; INSERT Fernanda; SAVEPOINT p2; INSERT Juliana; ROLLBACK TO SAVEPOINT p2; COMMIT; Quem fica gravado?", ["Só Pedro", "Pedro e Fernanda", "Pedro, Fernanda e Juliana", "Ninguém"], 1, "O rollback ao p2 desfaz só o que veio depois dele (Juliana); o COMMIT confirma o restante."],
    [0, 0, "Qual comando remove linhas mas mantém a estrutura da tabela?", ["DROP TABLE clientes", "ALTER TABLE clientes", "DELETE FROM clientes", "TRUNCATE COLUMN clientes"], 2, "DELETE é DML e remove linhas; DROP TABLE (DDL) destrói a tabela inteira."],
    [0, 1, "Em alunos(id, nome, idade, curso), o que ocorre com idade e curso em <code>INSERT INTO alunos (id, nome) VALUES (10,'Fernanda');</code>?", ["O comando falha", "Recebem NULL ou o valor DEFAULT", "Recebem 0 e ''", "O registro fica oculto"], 1, "Colunas omitidas recebem NULL (se permitido) ou DEFAULT."],
    [0, 1, "Escreva um UPDATE que aumente em 10% o preco dos produtos da categoria_id 3.", null, "UPDATE produtos SET preco = preco * 1.10 WHERE categoria_id = 3;", "O WHERE limita a alteração à categoria 3; sem ele todas as linhas mudariam."],
    [0, 2, "Identifique o erro: <code>DELETE clientes WHERE id_cliente = 5;</code>", ["Falta a palavra FROM", "WHERE não é permitido em DELETE", "Deve-se usar DROP", "Está correto"], 0, "A sintaxe é DELETE FROM tabela WHERE condição."],
    [0, 2, "Escreva um INSERT declarando as colunas para adicionar 'Ana Silva' com e-mail 'ana.silva@email.com' em clientes(nome, email).", null, "INSERT INTO clientes (nome, email) VALUES ('Ana Silva', 'ana.silva@email.com');", "Declarar as colunas é boa prática: o comando não depende da ordem do esquema."],
    [0, 2, "Qual prática reduz o risco antes de um DELETE crítico?", ["Remover o WHERE", "Executá-lo duas vezes", "Rodar antes um SELECT com o mesmo WHERE", "Usar DROP TABLE"], 2, "Um SELECT com o mesmo filtro mostra quais linhas serão afetadas."],
    [1, 0, "Qual cláusula ordena do maior para o menor?", ["ORDER BY preco ASC", "ORDER BY preco DESC", "SORT BY preco", "GROUP BY preco"], 1, "DESC é descendente; ASC é o padrão."],
    [1, 0, "BETWEEN 50 AND 100 inclui os valores 50 e 100?", ["Não", "Só o 50", "Só o 100", "Sim, o intervalo é inclusivo"], 3, "BETWEEN é inclusivo nos dois extremos."],
    [1, 1, "Qual consulta retorna os 5 produtos mais caros?", ["SELECT TOP 5 * FROM produtos;", "SELECT * FROM produtos LIMIT 5 ORDER BY preco;", "SELECT * FROM produtos ORDER BY preco DESC LIMIT 5;", "SELECT 5 * FROM produtos;"], 2, "LIMIT vem depois de ORDER BY; TOP n não é MySQL."],
    [1, 1, "Qual WHERE retorna status 'Pendente' ou 'Em Processamento'?", ["status = 'Pendente','Em Processamento'", "status IN ('Pendente','Em Processamento')", "status LIKE ('Pendente','Em Processamento')", "status BETWEEN 'Pendente' AND 'Em Processamento'"], 1, "IN compara com uma lista de valores."],
    [1, 2, "Escreva a consulta: nome, cidade e idade de usuarios das cidades 'Mogi', 'Suzano' ou 'Poá', com idade maior ou igual a 21, do mais velho para o mais novo.", null, "SELECT nome, cidade, idade FROM usuarios WHERE cidade IN ('Mogi', 'Suzano', 'Poá') AND idade >= 21 ORDER BY idade DESC;", "IN para a lista de cidades, AND para a idade e ORDER BY idade DESC."],
    [1, 2, "Identifique o erro: <code>SELECT nome FROM produtos WHERE preco > 10 LIMIT 5 ORDER BY preco;</code>", ["Falta GROUP BY", "LIMIT deve vir depois de ORDER BY", "WHERE deve vir depois de ORDER BY", "Não há erro"], 1, "Ordem das cláusulas: WHERE, ORDER BY, LIMIT."],
    [2, 0, "Qual JOIN retorna apenas as linhas com correspondência nas duas tabelas?", ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "CROSS JOIN"], 2, "INNER JOIN descarta linhas sem par."],
    [2, 0, "Qual junção lista todos os clientes (esquerda), inclusive os sem pedidos?", ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "UNION"], 1, "LEFT JOIN preserva toda a tabela à esquerda."],
    [2, 1, "Escreva um INNER JOIN com aliases: nome do aluno (alunos a) e do curso (cursos c), com a.curso_id = c.id.", null, "SELECT a.nome, c.nome FROM alunos AS a INNER JOIN cursos AS c ON a.curso_id = c.id;", "A ligação é feita na cláusula ON entre FK e PK."],
    [2, 1, "Como simular FULL JOIN no MySQL?", ["FULL OUTER JOIN direto", "UNION entre LEFT JOIN e RIGHT JOIN", "CROSS JOIN com WHERE", "INNER JOIN duplo"], 1, "O MySQL não suporta FULL JOIN diretamente; usa-se UNION."],
    [2, 2, "Escreva uma consulta que liste o nome dos clientes (clientes c) sem nenhum pedido (pedidos p), ligando por id_cliente.", null, "SELECT c.nome FROM clientes c LEFT JOIN pedidos p ON c.id_cliente = p.id_cliente WHERE p.id_pedido IS NULL;", "LEFT JOIN preenche com NULL a direita; filtrar IS NULL isola os sem pedido."],
    [2, 2, "Quantas linhas gera <code>SELECT * FROM clientes CROSS JOIN pedidos</code> com 6 clientes e 8 pedidos?", ["14", "6", "8", "48"], 3, "Produto cartesiano: 6 × 8 = 48."],
    [3, 0, "Para que serve INSERT INTO ... SELECT?", ["Criar tabelas", "Copiar dados de uma consulta para outra tabela sem VALUES", "Apagar duplicados", "Atualizar várias linhas"], 1, "Copia o resultado do SELECT para uma tabela existente."],
    [3, 0, "Em INSERT ... SELECT, as colunas são mapeadas por:", ["Nome", "Tipo", "Posição", "Ordem alfabética"], 2, "O mapeamento é posicional."],
    [3, 1, "Escreva um INSERT ... SELECT que copie id e nome de candidatos para aprovados(candidato_id, nome_aprovado) com nota >= 7.0.", null, "INSERT INTO aprovados (candidato_id, nome_aprovado) SELECT id, nome FROM candidatos WHERE nota >= 7.0;", "A ordem das colunas do SELECT deve casar com a do INSERT."],
    [3, 1, "Qual o risco de executar o mesmo INSERT ... SELECT duas vezes sem proteção?", ["Apaga a primeira carga", "Duplica os registros", "Vira um UPDATE", "Esvazia a origem"], 1, "As mesmas linhas são inseridas novamente."],
    [3, 2, "Escreva o INSERT ... SELECT que copie clientes com status 'Inativo' para clientes_inativos(id_cliente, nome, email, data_desativacao), usando NOW().", null, "INSERT INTO clientes_inativos (id_cliente, nome, email, data_desativacao) SELECT id_cliente, nome, email, NOW() FROM clientes WHERE status = 'Inativo';", "NOW() entra como valor calculado na posição da data_desativacao."],
    [3, 2, "O destino tem coluna NOT NULL sem DEFAULT que o SELECT não fornece. O que ocorre?", ["Recebe NULL", "Falha por violar NOT NULL", "Recebe 0", "A coluna é ignorada"], 1, "O INSERT ... SELECT deve respeitar restrições como NOT NULL e FOREIGN KEY."],
    [4, 0, "Qual função retorna a data e a hora atuais?", ["CURDATE()", "NOW()", "DATEDIFF()", "DATE_ADD()"], 1, "CURDATE retorna só a data."],
    [4, 0, "Qual função concatena textos?", ["JOIN", "SUBSTRING", "CONCAT", "LENGTH"], 2, "CONCAT(str1, str2, ...)."],
    [4, 1, "Qual função retorna a diferença em dias entre duas datas?", ["DATEDIFF", "DATE_ADD", "CEIL", "LENGTH"], 0, "DATEDIFF(data1, data2)."],
    [4, 1, "CEIL(4.1) e FLOOR(4.9) retornam, respectivamente:", ["5 e 4", "4 e 5", "5 e 5", "4 e 4"], 0, "CEIL arredonda para cima e FLOOR para baixo."],
    [4, 1, "Qual consulta extrai o ano de data_nascimento?", ["YEAR_OF(data_nascimento)", "EXTRACT(YEAR FROM data_nascimento)", "SUBSTRING(YEAR, data_nascimento)", "NOW(YEAR, data_nascimento)"], 1, "Sintaxe: EXTRACT(parte FROM coluna_data)."],
    [4, 2, "Escreva uma consulta em funcionarios com UPPER(nome) como nome_maiusculo, ROUND(SQRT(salario), 2) como raiz_salario e NOW() como data_consulta.", null, "SELECT UPPER(nome) AS nome_maiusculo, ROUND(SQRT(salario), 2) AS raiz_salario, NOW() AS data_consulta FROM funcionarios;", "Funções escalares podem ser aninhadas e recebem alias com AS."],
    [5, 0, "Qual função soma os valores de uma coluna numérica?", ["COUNT", "SUM", "AVG", "MAX"], 1, "SUM soma; COUNT conta; AVG calcula a média."],
    [5, 0, "Qual cláusula filtra grupos depois do GROUP BY?", ["WHERE", "ORDER BY", "HAVING", "LIMIT"], 2, "HAVING filtra grupos e aceita funções agregadas."],
    [5, 1, "Com os valores 10, NULL e 20 em uma coluna, qual o resultado de AVG?", ["10", "15", "20", "30"], 1, "AVG ignora NULL: (10 + 20) / 2 = 15."],
    [5, 1, "Por que gera erro (ONLY_FULL_GROUP_BY): <code>SELECT departamento, nome, SUM(salario) FROM funcionario GROUP BY departamento;</code>?", ["SUM não combina com GROUP BY", "nome não é agregada nem está no GROUP BY", "Falta ORDER BY", "Falta alias"], 1, "Toda coluna não agregada do SELECT deve constar no GROUP BY."],
    [5, 2, "Escreva a consulta em produtos: categoria_id, COUNT(*) como total_produtos e AVG(preco) como preco_medio, só com status 'Ativo', mantendo categorias com preço médio maior que 100.", null, "SELECT categoria_id, COUNT(*) AS total_produtos, AVG(preco) AS preco_medio FROM produtos WHERE status = 'Ativo' GROUP BY categoria_id HAVING AVG(preco) > 100;", "WHERE filtra linhas antes do agrupamento; HAVING filtra os grupos pela agregada."],
    [5, 2, "Qual consulta está correta para listar vendedores com mais de 5 vendas?", ["SELECT vendedor FROM vendas WHERE COUNT(*) > 5 GROUP BY vendedor;", "SELECT vendedor FROM vendas GROUP BY vendedor HAVING COUNT(*) > 5;", "SELECT vendedor FROM vendas HAVING COUNT(*) > 5;", "SELECT COUNT(vendedor) > 5 FROM vendas;"], 1, "WHERE não aceita agregadas; use HAVING após o GROUP BY."],
    [6, 0, "Qual a principal vantagem de um índice?", ["Reduzir o espaço em disco", "Acelerar leituras com WHERE, JOIN e ORDER BY", "Acelerar INSERT", "Substituir a chave primária"], 1, "Índices aceleram a leitura, ao custo de espaço e de escritas mais lentas."],
    [6, 0, "Qual estrutura os índices usam no InnoDB?", ["Hash", "Lista ligada", "B-Tree", "Fila"], 2, "Geralmente árvores B-Tree."],
    [6, 1, "Escreva o comando que cria o índice único uq_usuarios_cpf na coluna cpf de usuarios.", null, "CREATE UNIQUE INDEX uq_usuarios_cpf ON usuarios (cpf);", "UNIQUE garante valores exclusivos na coluna."],
    [6, 1, "Qual comando remove o índice idx_clientes_email da tabela clientes?", ["DELETE INDEX idx_clientes_email;", "DROP INDEX idx_clientes_email ON clientes;", "REMOVE INDEX idx_clientes_email;", "ALTER INDEX DROP idx_clientes_email;"], 1, "DROP INDEX nome ON tabela."],
    [6, 2, "Escreva o comando que cria o índice composto idx_pedidos_cliente_data em pedidos(id_cliente, data_pedido).", null, "CREATE INDEX idx_pedidos_cliente_data ON pedidos (id_cliente, data_pedido);", "A ordem das colunas importa pela regra do prefixo à esquerda."],
    [6, 2, "Qual consulta NÃO aproveita um índice simples em data_pedido?", ["WHERE data_pedido = '2026-05-10'", "WHERE data_pedido >= '2026-01-01'", "WHERE MONTH(data_pedido) = 5", "ORDER BY data_pedido"], 2, "Aplicar função à coluna impede o uso do índice."],
    [7, 0, "Qual comando executa uma Stored Procedure?", ["SELECT proc()", "EXEC proc", "RUN proc", "CALL proc()"], 3, "Procedures são invocadas com CALL."],
    [7, 0, "Function aceita apenas parâmetros IN. Quais modos a Procedure suporta?", ["Apenas IN", "IN, OUT e INOUT", "Apenas OUT", "Nenhum"], 1, "Procedures suportam IN, OUT e INOUT."],
    [7, 1, "Escreva a function CalculaDobro(numero INT) que retorna INT, com DETERMINISTIC, usando DELIMITER $$.", null, "DELIMITER $$ CREATE FUNCTION CalculaDobro(numero INT) RETURNS INT DETERMINISTIC BEGIN RETURN numero * 2; END $$ DELIMITER ;", "A function termina com RETURN e usa DELIMITER por causa do ; interno."],
    [7, 1, "Como executar uma procedure <code>VerificaNota(IN p_nota DECIMAL(4,2))</code>?", ["SELECT VerificaNota(7.5);", "EXEC VerificaNota(7.5);", "CALL VerificaNota(7.5);", "RUN VerificaNota(7.5);"], 2, "CALL é o comando de invocação de procedures."],
    [7, 2, "Segundo o guia, o que se espera de DML dentro de uma Function usada em consultas?", ["É a prática recomendada", "O uso é restrito; alterações de estado cabem à Procedure", "É obrigatório", "Só com OUT"], 1, "Functions não devem alterar o estado do banco em consultas."],
    [7, 2, "Com a função CalcularDesconto(valor, percentual) = valor - (valor * (percentual / 100)), qual o resultado de CalcularDesconto(200, 10)?", ["20", "180", "190", "210"], 1, "200 - (200 × 0,10) = 180."],
    [8, 0, "Um trigger é configurado por:", ["Momento (BEFORE/AFTER) e Evento (INSERT/UPDATE/DELETE)", "Apenas a tabela", "Apenas FOR EACH ROW", "Apenas o momento"], 0, "Momento + Evento, com FOR EACH ROW."],
    [8, 0, "Qual comando aborta a operação com mensagem personalizada?", ["ROLLBACK TRIGGER", "SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = '...'", "RETURN ERROR", "DROP EVENT"], 1, "SIGNAL SQLSTATE lança o erro e cancela o DML."],
    [8, 1, "Em um trigger BEFORE INSERT, o que está disponível?", ["Só OLD", "OLD e NEW com valores", "Só NEW; OLD é indefinido", "Nenhum"], 2, "No INSERT só existe NEW."],
    [8, 1, "Em um trigger AFTER UPDATE, OLD e NEW guardam:", ["OLD o valor novo e NEW o antigo", "OLD o valor original e NEW o atualizado", "Ambos o antigo", "Ambos o novo"], 1, "OLD é o estado anterior; NEW é o novo."],
    [8, 2, "Escreva o trigger trg_impede_preco_zero (BEFORE INSERT em produtos): se NEW.preco <= 0, SIGNAL SQLSTATE '45000' com a mensagem 'Preço inválido'. Use DELIMITER $$.", null, "DELIMITER $$ CREATE TRIGGER trg_impede_preco_zero BEFORE INSERT ON produtos FOR EACH ROW BEGIN IF NEW.preco <= 0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Preço inválido'; END IF; END $$ DELIMITER ;", "Validações usam BEFORE para impedir a gravação."],
    [8, 2, "Qual trigger deve validar e bloquear preço negativo antes de gravar?", ["AFTER INSERT", "BEFORE INSERT", "AFTER DELETE", "BEFORE DELETE"], 1, "BEFORE INSERT permite interromper a inserção; AFTER ocorre tarde demais."],
    [9, 0, "Qual propriedade garante que, após o COMMIT, os dados persistam mesmo com falha do servidor?", ["Atomicidade", "Isolamento", "Consistência", "Durabilidade"], 3, "Durabilidade."],
    [9, 0, "Qual comando confirma permanentemente as alterações da transação?", ["ROLLBACK", "COMMIT", "SAVEPOINT", "BEGIN"], 1, "COMMIT torna as alterações permanentes."],
    [9, 1, "Transações concorrentes não interferem entre si antes de concluídas. Qual propriedade?", ["Isolamento", "Atomicidade", "Durabilidade", "Consistência"], 0, "Isolamento."],
    [9, 1, "Qual comando desfaz todas as alterações da transação corrente?", ["COMMIT", "SAVEPOINT", "ROLLBACK", "START TRANSACTION"], 2, "ROLLBACK desfaz tudo desde o início da transação."],
    [9, 2, "Escreva a transação: subtrair 200.00 do saldo da conta 1, somar 200.00 à conta 2 (tabela contas, coluna id_conta) e confirmar.", null, "START TRANSACTION; UPDATE contas SET saldo = saldo - 200.00 WHERE id_conta = 1; UPDATE contas SET saldo = saldo + 200.00 WHERE id_conta = 2; COMMIT;", "Os dois UPDATEs formam um bloco indivisível confirmado com COMMIT."],
    [9, 2, "Após START TRANSACTION; UPDATE A; SAVEPOINT s1; UPDATE B; ROLLBACK TO SAVEPOINT s1; COMMIT; o que fica gravado?", ["Só A", "A e B", "Nada", "Só B"], 0, "O rollback ao s1 desfaz só o UPDATE B; o COMMIT confirma A."]
];

const TH = {
    0: ["DML manipula dados: INSERT adiciona, UPDATE altera e DELETE remove linhas. Sem WHERE, UPDATE e DELETE afetam todas as linhas.", "INSERT INTO clientes (nome, email) VALUES ('Ana','a@e.com'),('Beto','b@e.com');\nUPDATE produtos SET preco = preco * 1.10 WHERE categoria_id = 3;\nDELETE FROM clientes WHERE id_cliente = 5;", "Colunas omitidas no INSERT recebem NULL ou DEFAULT. DELETE sem WHERE mantém a estrutura; DROP TABLE a destrói.", "Esquecer o WHERE."],
    1: ["SELECT projeta colunas; WHERE filtra; ORDER BY ordena (ASC padrão); LIMIT restringe a quantidade.", "SELECT nome, preco FROM produtos\nWHERE preco BETWEEN 10 AND 50 AND status IN ('A','B') AND nome LIKE 'Ma%'\nORDER BY preco DESC, nome ASC LIMIT 5;", "BETWEEN é inclusivo. % = vários caracteres, _ = exatamente um. NULL só com IS NULL.", "Usar = NULL; esquecer que BETWEEN inclui os extremos."],
    2: ["JOIN combina tabelas por PK/FK. INNER mantém só correspondências; LEFT mantém toda a esquerda e preenche a direita com NULL; RIGHT é o inverso. CROSS JOIN gera N × M linhas. FULL JOIN não existe direto no MySQL (usa-se UNION).", "SELECT c.nome, p.id_pedido\nFROM clientes c LEFT JOIN pedidos p ON c.id_cliente = p.id_cliente;", "Juntar sem ON/WHERE gera produto cartesiano.", "Confundir INNER com LEFT; esquecer a condição ON."],
    3: ["INSERT INTO ... SELECT copia dados de consultas para outra tabela, sem VALUES.", "INSERT INTO clientes_inativos (id_cliente, nome, email, data_desativacao)\nSELECT id_cliente, nome, email, NOW() FROM clientes WHERE status = 'Inativo';", "Quantidade, ordem e tipos das colunas devem ser compatíveis; o mapeamento é posicional. Respeite NOT NULL e FOREIGN KEY.", "Colunas invertidas; executar duas vezes e duplicar registros."],
    4: ["Funções escalares: data (NOW, CURDATE, DATEDIFF, DATE_ADD), matemática (ROUND, CEIL, FLOOR, ABS), texto (CONCAT, UPPER, LOWER, SUBSTRING, LENGTH) e DISTINCT.", "SELECT DISTINCT UPPER(cidade), ROUND(preco,1), DATEDIFF(NOW(), data_cadastro) FROM clientes;", "DISTINCT elimina linhas duplicadas do resultado.", "Confundir ROUND com TRUNCATE."],
    5: ["Agregadas: COUNT, SUM, AVG, MAX, MIN. GROUP BY agrupa; HAVING filtra os grupos. WHERE filtra linhas antes e não aceita agregadas.", "SELECT categoria_id, COUNT(*), AVG(preco) FROM produtos\nWHERE status='Ativo' GROUP BY categoria_id HAVING AVG(preco) > 100;", "COUNT(*) conta todas as linhas; COUNT(coluna) ignora NULL. Colunas não agregadas do SELECT entram no GROUP BY.", "Usar agregada no WHERE; colocar no SELECT coluna fora do GROUP BY."],
    6: ["Índices (B-Tree no InnoDB) aceleram leitura em WHERE, JOIN e ORDER BY, mas ocupam espaço e deixam INSERT/UPDATE/DELETE mais lentos.", "CREATE INDEX idx_email ON clientes(email);\nCREATE UNIQUE INDEX uq_cpf ON usuarios(cpf);\nDROP INDEX idx_email ON clientes;\nEXPLAIN SELECT * FROM clientes WHERE email='x';", "Em índice composto vale o prefixo à esquerda. Funções sobre a coluna (MONTH(data)) impedem o uso do índice.", "Indexar tudo; ignorar o custo nas escritas."],
    7: ["Function retorna um único valor (RETURN), aceita só parâmetros IN e é usada em SELECT. Procedure usa CALL, permite DML e aceita IN, OUT e INOUT.", "DELIMITER //\nCREATE FUNCTION Dobro(n INT) RETURNS INT DETERMINISTIC\nBEGIN RETURN n * 2; END //\nDELIMITER ;\nSELECT Dobro(4);\nCALL ProcessarPagamento(101, @st);", "DELIMITER evita que o ; interno encerre o CREATE.", "Usar CALL em function ou SELECT em procedure."],
    8: ["Trigger executa automaticamente em um evento DML (BEFORE/AFTER + INSERT/UPDATE/DELETE) com FOR EACH ROW. OLD é o estado anterior; NEW é o novo. SIGNAL SQLSTATE aborta a operação.", "CREATE TRIGGER trg_preco BEFORE INSERT ON produtos FOR EACH ROW\nBEGIN\n IF NEW.preco < 0 THEN\n  SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Preço negativo';\n END IF;\nEND", "INSERT: só NEW. DELETE: só OLD. UPDATE: ambos. Validação usa BEFORE; auditoria usa AFTER.", "Trocar OLD e NEW."],
    9: ["Transação é um bloco indivisível. ACID: Atomicidade (tudo ou nada), Consistência, Isolamento e Durabilidade (após o COMMIT). Comandos: START TRANSACTION, COMMIT, ROLLBACK, SAVEPOINT e ROLLBACK TO SAVEPOINT.", "START TRANSACTION;\nUPDATE contas SET saldo = saldo - 500 WHERE id_conta = 10;\nSAVEPOINT sp1;\nUPDATE contas SET saldo = saldo + 500 WHERE id_conta = 20;\nCOMMIT;", "ROLLBACK TO SAVEPOINT desfaz só o que veio depois do ponto. Use InnoDB.", "Achar que o rollback ao savepoint desfaz tudo."]
};

const VID = {
    "DML (INSERT, UPDATE, DELETE, SELECT)": [0, 1, [["COMO USAR INSERT, UPDATE, DELETE E SELECT NO SQL PASSO A PASSO", "FyZqMxELrb0"], ["Comandos fundamentais do SQL — Root #13", "lJH-Ovx6KWA"]]],
    "JOIN": [2, 2, [["SQL Joins Nunca Foram Tão Fáceis! INNER, LEFT, RIGHT e FULL JOIN", "Lt8Hry6N334"], ["Learn MySQL joins in 5 minutes!", "G3lJAxg1cy8"]]],
    "Funções Agregadas, GROUP BY e HAVING": [5, 5, [["Funções de Agregação no SQL (SUM, COUNT, AVG, MIN e MAX)", "BBASKdGg2Wo"], ["COMO AGRUPAR VALORES E COMO USAR GROUP BY E HAVING", "jiQhZ6v3pMU"]]],
    "Índices no MySQL": [6, 6, [["Indexar Tabelas em MySQL — CREATE INDEX", "HsZA-pPAt7g"], ["A melhor explicação sobre índices que você já viu", "F5Ak31ToOjo"]]],
    "Stored Procedures, Triggers e Transações": [7, 9, [["Learn MySQL #17: Views & JSON: Stored Procedures, Triggers, JSON Indexes", "rWPXvB2oul4"], ["SQL Transactions Explained — COMMIT, ROLLBACK & SAVEPOINT", "s-fbOSR2xVM"]]]
};

let S = { tab: 0, done: {}, hist: [], cfg: { t: -1, l: -1, n: 10 } };
try { Object.assign(S, JSON.parse(localStorage.getItem("sqlst") || "{}")) } catch (e) { }
let run = null, focus = -1;
const sv = () => { try { localStorage.setItem("sqlst", JSON.stringify(S)) } catch (e) { } };
const $ = h => document.getElementById("app").innerHTML = h;
const norm = s => s.toLowerCase().replace(/\bas\b/g, "").replace(/[`;]/g, "").replace(/"/g, "'").replace(/\s*([(),=<>+*])\s*/g, "$1").replace(/\s+/g, " ").trim();
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function stats() {
    const r = TOP.map(() => ({ a: 0, e: 0 }));
    for (const k in S.done) { const q = Q[k]; if (!q) continue; const h = S.done[k]; h.ok ? r[q[0]].a++ : r[q[0]].e++ }
    return r;
}
function go(t) { S.tab = t; sv(); draw() }
function draw() {
    n0.classList.toggle("on", S.tab == 0);
    n1.classList.toggle("on", S.tab == 1);
    S.tab == 0 ? quiz() : study();
}

function quiz() {
    if (run && run.fin) return result();
    if (run) return question();
    const st = stats(), ans = st.reduce((a, x) => a + x.a + x.e, 0), ac = st.reduce((a, x) => a + x.a, 0), pool = filt().length;
    $(`<h1>Banco de Dados & SQL</h1><p class="mu">Pratique os 10 tópicos do guia de MySQL. Seus erros alimentam as recomendações da aba de estudo.</p>
<div class="c"><div class="row sp"><div><b>${Q.length}</b><div class="mu">questões</div></div><div><b>${ans}</b><div class="mu">respondidas</div></div><div><b>${ans ? Math.round(100 * ac / ans) : 0}%</b><div class="mu">aproveitamento</div></div><div><b>${S.hist.length}</b><div class="mu">sessões</div></div></div><div class="bar" style="margin-top:12px"><i style="width:${100 * ans / Q.length}%"></i></div></div>
<div class="c"><h2>Configurar sessão</h2><h3>Tópico</h3><div class="row">${[-1, ...TOP.keys()].map(i => `<button class="chip ${S.cfg.t == i ? "on" : ""}" onclick="S.cfg.t=${i};quiz()">${i < 0 ? "Todos" : i + 1 + ". " + TOP[i]}</button>`).join("")}</div>
<h3>Dificuldade</h3><div class="row">${[-1, 0, 1, 2].map(i => `<button class="chip ${S.cfg.l == i ? "on" : ""}" onclick="S.cfg.l=${i};quiz()">${i < 0 ? "Todas" : LV[i]}</button>`).join("")}</div>
<h3>Quantidade (máx. ${pool})</h3><input type="number" min="1" max="${pool}" value="${Math.min(S.cfg.n, pool)}" onchange="S.cfg.n=+this.value"><div class="row" style="margin-top:16px"><button class="btn" ${pool ? "" : "disabled"} onclick="start()">Iniciar quiz</button></div></div>`);
    sv();
}
const filt = () => Q.map((q, i) => i).filter(i => (S.cfg.t < 0 || Q[i][0] == S.cfg.t) && (S.cfg.l < 0 || Q[i][1] == S.cfg.l));

function start(ids) {
    let p = ids || filt().sort(() => Math.random() - .5).slice(0, Math.max(1, Math.min(S.cfg.n, filt().length)));
    run = { ids: p, i: 0, res: [], t0: Date.now(), sel: -1, chk: false };
    quiz();
}

function question() {
    const id = run.ids[run.i], q = Q[id], o = q[3];
    $(`<div class="c"><div class="row sp"><span class="mu">Questão ${run.i + 1} de ${run.ids.length} · ${TOP[q[0]]}</span><span class="chip on">${LV[q[1]]}</span></div><div class="bar" style="margin:10px 0"><i style="width:${100 * run.i / run.ids.length}%"></i></div>
<p>${q[2]}</p>${o ? o.map((t, k) => `<button class="opt ${run.chk ? (k == q[4] ? "ok" : k == run.sel ? "er" : "") : run.sel == k ? "sel" : ""}" ${run.chk ? "disabled" : ""} onclick="run.sel=${k};question()">${"abcd"[k]}) ${t}</button>`).join("") : `<textarea id="sq" spellcheck="false" placeholder="Escreva seu comando SQL" ${run.chk ? "disabled" : ""}>${run.txt || ""}</textarea>`}
${run.chk ? `<div class="ex"><b>${run.ok ? "Correto." : "Incorreto."}</b> ${q[5]}${o ? "" : `<pre>${esc(q[4])}</pre><p class="mu">Comparação orientativa: a verificação ignora espaços, maiúsculas, ponto e vírgula e AS, mas aliases diferentes podem ser marcados como diferença.</p>`}</div>
<div class="row">${!o && !run.ok && !run.forced ? `<button class="btn g" onclick="force()">Considerar minha resposta correta</button>` : ""}<button class="btn" onclick="nextQ()">${run.i + 1 < run.ids.length ? "Próxima" : "Ver resultado"}</button></div>`
            : `<div class="row"><button class="btn" ${o && run.sel < 0 ? "disabled" : ""} onclick="conf()">${o ? "Confirmar resposta" : "Verificar resposta"}</button>${o ? "" : `<button class="btn g" onclick="document.getElementById('sq').value=''">Limpar</button>`}</div>`}</div>`);
}

function conf() {
    const id = run.ids[run.i], q = Q[id];
    if (q[3]) run.ok = run.sel == q[4];
    else { run.txt = document.getElementById("sq").value; run.ok = norm(run.txt) == norm(q[4]) }
    run.chk = true; S.done[id] = { ok: run.ok }; sv(); question();
}
function force() { run.ok = true; S.done[run.ids[run.i]] = { ok: true }; sv(); run.forced = true; question() }
function nextQ() {
    run.res.push({ id: run.ids[run.i], ok: run.ok });
    run.i++; run.sel = -1; run.chk = false; run.txt = ""; run.forced = false;
    if (run.i >= run.ids.length) { run.fin = true; S.hist.push({ d: Date.now(), a: run.res.filter(r => r.ok).length, n: run.res.length }); sv() }
    quiz();
}

function result() {
    const r = run.res, a = r.filter(x => x.ok).length, t = Math.round((Date.now() - run.t0) / 1000), bt = {};
    r.forEach(x => { const k = Q[x.id][0]; (bt[k] = bt[k] || [0, 0])[x.ok ? 0 : 1]++ });
    const wr = r.filter(x => !x.ok).map(x => x.id);
    $(`<div class="c"><h1>${Math.round(100 * a / r.length)}% de aproveitamento</h1><p>${a} acertos · ${r.length - a} erros · ${Math.floor(t / 60)}min ${t % 60}s</p></div>
<div class="c"><h2>Desempenho por tópico</h2>${Object.keys(bt).map(k => `<p class="mu">${TOP[k]}: ${bt[k][0]} certas, ${bt[k][1]} erradas</p><div class="bar"><i style="width:${100 * bt[k][0] / (bt[k][0] + bt[k][1])}%"></i></div>`).join("")}</div>
<div class="c"><h2>Para revisar</h2>${wr.length ? wr.map(i => `<p><a href="#" onclick="rev(${Q[i][0]});return false">${TOP[Q[i][0]]}</a> <span class="mu">— ${Q[i][2].replace(/<[^>]+>/g, "").slice(0, 70)}…</span></p>`).join("") : "<p>Nenhum erro nesta sessão.</p>"}</div>
<div class="row"><button class="btn" ${wr.length ? "" : "disabled"} onclick="start([...${JSON.stringify(wr)}])">Refazer erradas</button><button class="btn g" onclick="run=null;quiz()">Voltar ao início</button></div>`);
}

function rev(t) {
    focus = t; go(1);
    setTimeout(() => { const e = document.getElementById("t" + t); e && (e.open = true, e.scrollIntoView({ behavior: "smooth" })) }, 50);
}

function study() {
    const st = stats();
    const sc = st.map((x, i) => ({ i, e: x.e, a: x.a, p: x.a + x.e ? x.a / (x.a + x.e) : null }));
    const need = sc.filter(x => x.e > 0 && (x.p < .7)).sort((a, b) => a.p - b.p);
    const best = sc.filter(x => x.p !== null).sort((a, b) => b.p - a.p).slice(0, 3);
    const vf = t => Object.entries(VID).filter(([k, v]) => t >= v[0] && t <= v[1]);
    $(`<h1>Conteúdo de Estudo</h1>
<div class="c"><h2>Diagnóstico</h2>${sc.every(x => x.p === null) ? '<p class="mu">Responda questões no Quiz para gerar seu diagnóstico.</p>' : `<p class="mu">Melhor desempenho: ${best.map(x => TOP[x.i] + " (" + Math.round(100 * x.p) + "%)").join("; ")}</p>`}
<h3>Precisa revisar</h3>${need.length ? need.map(x => `<p><a href="#" onclick="rev(${x.i});return false">${TOP[x.i]}</a> <span class="mu">${x.e} erro(s), ${Math.round(100 * x.p)}% de acerto</span></p>`).join("") : '<p class="mu">Nenhum tópico com desempenho abaixo de 70%.</p>'}
<h3>Progresso por tópico</h3>${sc.map(x => `<div class="mu">${x.i + 1}. ${TOP[x.i]}</div><div class="bar" style="margin-bottom:6px"><i style="width:${x.p === null ? 0 : 100 * x.p}%"></i></div>`).join("")}</div>
${TOP.map((n, i) => {
        const t = TH[i], isN = need.some(x => x.i == i); return `<details class="c" id="t${i}" ${focus == i ? "open" : ""}><summary>${i + 1}. ${n}${isN ? ' <span class="chip on">revisar</span>' : ""}</summary><p>${t[0]}</p><h3>Sintaxe e exemplo</h3><pre>${esc(t[1])}</pre><h3>Ponto de atenção para a prova</h3><p>${t[2]}</p><h3>Erro comum</h3><p>${t[3]}</p>
${vf(i).length ? `<h3>Vídeos</h3>${vf(i).map(([k, v]) => v[2].map(x => `<p><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${x[1]}">${x[0]}</a></p>`).join("")).join("")}` : ""}</details>`
    }).join("")}
<div class="c"><h2>Vídeos por assunto</h2>${Object.entries(VID).map(([k, v]) => `<h3>${k}</h3>${v[2].map(x => `<p><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${x[1]}">${x[0]}</a></p>`).join("")}`).join("")}</div>`);
    focus = -1;
}

draw();