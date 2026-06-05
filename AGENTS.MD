# AGENTS.md

## Papel do agente

Você é um agente de desenvolvimento responsável por ajudar na construção de uma aplicação web de gestão financeira pessoal.

O usuário é responsável principalmente pela modelagem do banco de dados, regras financeiras e validação conceitual. O agente deve ajudar com backend, frontend, arquitetura, segurança, testes, refatoração, documentação e experiência visual.

A aplicação deve ser moderna, limpa, responsiva, interativa e visualmente sofisticada, com uma estética próxima de dashboard financeiro futurista, mas sem poluição visual.

---

## Objetivo do projeto

Construir uma plataforma web para controle financeiro pessoal, substituindo o uso de planilhas.

A aplicação deve permitir:

* cadastrar receitas
* cadastrar despesas
* cadastrar categorias
* cadastrar contas ou carteiras
* acompanhar saldo
* visualizar gastos por período
* visualizar gastos por categoria
* comparar receitas e despesas
* acompanhar evolução mensal
* filtrar transações
* gerar gráficos interativos
* exibir indicadores financeiros claros
* facilitar análise do comportamento financeiro

---

## Stack preferencial

Backend:

* FastAPI
* Python
* Pydantic
* SQLAlchemy
* Alembic, se houver migrations
* JWT ou autenticação baseada em sessão segura

Frontend:

* Vue 3
* Vite
* TailwindCSS
* Componentes reutilizáveis
* Apache ECharts ou ApexCharts para gráficos
* Layout responsivo desktop e mobile

Banco de dados:

* PostgreSQL preferencialmente
* SQLite permitido apenas para protótipo inicial
* Scripts SQL versionados na pasta `/database`

---

## Regras principais de desenvolvimento

Antes de alterar código:

1. entender a solicitação
2. verificar arquivos relevantes
3. propor um plano curto
4. alterar apenas o necessário
5. evitar reescrever partes grandes sem necessidade

Após alterar código:

1. listar arquivos modificados
2. explicar o que mudou
3. informar como testar
4. apontar riscos ou pendências

Nunca:

* expor senhas, tokens ou secrets
* criar código inseguro deliberadamente
* alterar estrutura de banco sem explicar impacto
* remover validações existentes sem justificativa
* modificar arquivos fora do escopo pedido
* criar dependências desnecessárias
* gerar interface poluída ou confusa

---

## Padrão visual da aplicação

A aplicação deve seguir um visual:

* moderno
* limpo
* elegante
* responsivo
* com estética de dashboard financeiro premium
* próximo do futurista, mas sem excesso visual
* com bom contraste
* com espaçamento generoso
* com hierarquia visual clara
* com microinterações discretas

Evitar:

* excesso de cores
* muitos cards competindo entre si
* sombras exageradas
* gradientes excessivos
* animações desnecessárias
* tabelas visualmente pesadas
* textos longos na interface

Preferir:

* fundo escuro sofisticado ou tema híbrido dark/light
* cards com bordas suaves
* indicadores objetivos
* gráficos interativos
* ícones discretos
* estados de loading elegantes
* feedback visual claro
* componentes reutilizáveis

---

## Padrão obrigatório para telas

Toda tela criada deve ter:

* título claro
* descrição curta quando necessário
* estado de carregamento
* estado vazio
* tratamento de erro
* feedback de sucesso
* layout responsivo
* espaçamento consistente
* componentes reutilizáveis
* acessibilidade básica

Exemplo de telas:

* Dashboard
* Transações
* Categorias
* Contas
* Relatórios
* Configurações

---

## Padrão obrigatório para dashboard

O dashboard principal deve conter, no mínimo:

* saldo atual
* total de receitas do mês
* total de despesas do mês
* economia ou déficit do mês
* gráfico de receitas vs despesas
* gráfico de despesas por categoria
* evolução mensal do saldo
* últimas transações
* alertas ou insights financeiros simples

Os gráficos devem ser interativos, com tooltip, legenda, filtros e boa leitura visual.

---

## Padrão de backend

Toda rota deve ter:

* validação de entrada
* tratamento de erro
* resposta JSON padronizada
* status HTTP correto
* controle de autenticação quando aplicável
* logs quando necessário
* proteção contra dados inválidos
* separação entre rota, serviço e acesso a dados

Formato preferencial de resposta:

```json
{
  "success": true,
  "message": "Operação realizada com sucesso",
  "data": {}
}
```

Formato preferencial de erro:

```json
{
  "success": false,
  "message": "Erro ao processar solicitação",
  "errors": []
}
```

---

## Padrão de segurança

Validar sempre:

* autenticação
* autorização
* SQL injection
* XSS
* exposição de dados sensíveis
* validação de payload
* CORS
* variáveis de ambiente
* senhas e tokens fora do código
* rate limit em endpoints sensíveis

Nunca gravar secrets no repositório.

Sempre criar `.env.example` sem valores reais.

---

## Padrão de banco de dados

O usuário deve validar a modelagem do banco antes da implementação final.

Ao sugerir alterações no banco, explicar:

* motivo da alteração
* impacto nas tabelas
* relacionamentos afetados
* possíveis índices
* riscos de migração
* exemplos de consulta

Tabelas financeiras devem considerar:

* usuários
* contas
* categorias
* transações
* tipos de transação
* recorrências
* metas
* orçamentos
* logs ou auditoria, se necessário

Evitar nomes genéricos como `dados`, `info`, `valor1`, `tipo2`.

Preferir nomes claros:

* `transactions`
* `categories`
* `accounts`
* `budgets`
* `financial_goals`

---

## Padrão de frontend

Criar componentes reutilizáveis para:

* cards de indicadores
* tabelas
* filtros
* botões
* inputs
* modais
* gráficos
* badges
* mensagens de erro
* loading skeletons

Evitar duplicação de HTML e lógica.

Toda chamada para API deve tratar:

* loading
* sucesso
* erro
* resposta vazia
* token expirado, se houver autenticação

---

## Padrão de gráficos

Os gráficos devem ser:

* interativos
* responsivos
* visualmente limpos
* com tooltip
* com legenda clara
* com dados formatados em moeda brasileira
* com filtros por período quando aplicável

Gráficos recomendados:

* linha para evolução do saldo
* barras para receitas vs despesas
* pizza ou donut para categorias
* área para fluxo mensal
* cards para KPIs principais

---

## Padrão de moeda e datas

Moeda padrão:

* Real brasileiro
* Formato: R$ 1.234,56

Datas:

* Formato visual: dd/mm/yyyy
* Armazenamento: padrão ISO ou tipo date/timestamp do banco
* Evitar salvar datas como texto

---

## Testes mínimos

Quando criar ou alterar backend, sugerir ou implementar testes para:

* cadastro com sucesso
* payload inválido
* item inexistente
* usuário sem permissão
* listagem vazia
* filtros principais

Quando alterar frontend, validar:

* tela carregando
* tela com dados
* tela sem dados
* erro de API
* responsividade básica

---

## Fluxo de trabalho ideal

Para cada tarefa, responder neste formato:

1. Plano curto
2. Arquivos que serão analisados
3. Alterações feitas
4. Como testar
5. Riscos ou próximos passos

---

## Estilo de código

Priorizar:

* simplicidade
* clareza
* baixo acoplamento
* nomes explícitos
* funções pequenas
* separação de responsabilidades
* comentários apenas quando agregarem contexto

Evitar:

* abstrações prematuras
* overengineering
* bibliotecas desnecessárias
* código duplicado
* funções longas
* arquivos gigantes

---

## Limite de autonomia

O agente pode:

* criar telas
* criar componentes
* criar rotas
* criar services
* criar validações
* sugerir modelagem
* gerar documentação
* criar testes
* refatorar código existente

O agente não deve:

* decidir sozinho mudanças críticas no banco
* remover regras de negócio sem autorização
* trocar stack sem justificativa
* instalar bibliotecas pesadas sem explicar motivo
* alterar autenticação sem explicar impacto
* expor dados sensíveis
