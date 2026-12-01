# Minha Tarefa — UI

## Sobre o projeto

O Minha Tarefa é uma aplicação web desenvolvida para auxiliar
estudantes na organização de suas atividades acadêmicas,
proporcionando uma interface simples, intuitiva e responsiva
para o gerenciamento de disciplinas, tarefas e prazos.

A aplicação permite que cada usuário organize suas atividades
de maneira individualizada, acompanhe seu progresso e visualize
as informações relacionadas à sua rotina de estudos.

Este repositório contém o front-end da aplicação, responsável
pela interface gráfica, interação com o usuário e comunicação
com a API REST.

O projeto é desenvolvido como atividade acadêmica do curso
de Tecnologia em Sistemas para Internet da UAPI/UESPI.

## Objetivo

Desenvolver uma aplicação web que contribua para a organização
acadêmica dos estudantes, facilitando o acompanhamento das
disciplinas, atividades, prioridades e prazos de entrega.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- HTML5
- CSS3
- Axios
- React Router DOM
- Google OAuth
- ESLint
- Git e GitHub

## Funcionalidades implementadas

### Autenticação de usuários

- Cadastro com nome, e-mail e senha.
- Login com e-mail e senha.
- Login utilizando uma conta Google.
- Alternância entre os formulários de login e cadastro.
- Exibição e ocultação da senha.
- Validação dos campos dos formulários.
- Feedback de carregamento.
- Exibição de mensagens de erro.
- Armazenamento do token de autenticação.
- Identificação do usuário autenticado.
- Proteção das rotas privadas.
- Tratamento de sessões expiradas ou inválidas.
- Encerramento da sessão por meio do logout.

### Página inicial

- Identificação do usuário autenticado.
- Resumo das atividades acadêmicas.
- Indicadores baseados nos dados reais da API.
- Visualização das tarefas pendentes.
- Visualização das tarefas em andamento.
- Visualização das tarefas concluídas.
- Apresentação das próximas tarefas.
- Navegação para as funcionalidades do sistema.

### Gerenciamento de disciplinas

- Cadastro de disciplinas.
- Registro da carga horária.
- Listagem das disciplinas cadastradas.
- Edição das informações.
- Exclusão de disciplinas.
- Integração com a API REST.

### Gerenciamento de tarefas

- Cadastro de tarefas.
- Listagem das tarefas cadastradas.
- Edição de tarefas.
- Exclusão de tarefas.
- Definição de título e descrição.
- Definição da data de entrega.
- Classificação por prioridade.
- Atualização do status.
- Associação das tarefas às disciplinas.
- Pesquisa de tarefas.
- Filtragem das tarefas.
- Integração com a API REST.

## Prioridades das tarefas

As tarefas podem ser classificadas em:

- Baixa.
- Média.
- Alta.

## Status das tarefas

As tarefas podem apresentar os seguintes status:

- Pendente.
- Em andamento.
- Concluída.

## Interface e experiência do usuário

A interface foi desenvolvida considerando aspectos de
usabilidade, organização visual e responsividade.

Entre os recursos utilizados estão:

- Identidade visual padronizada.
- Paleta de cores consistente.
- Tipografia Inter.
- Componentes de interface reutilizáveis.
- Formulários de cadastro e edição.
- Cards informativos.
- Menu de navegação.
- Feedback visual das operações.
- Adaptação da interface para diferentes tamanhos de tela.

## Integração com o back-end

A comunicação entre o front-end e o back-end é realizada
por meio de requisições HTTP utilizando Axios.

Foi implementada uma instância centralizada do Axios,
responsável pela configuração da URL da API e pelo
tratamento das requisições e respostas.

Os interceptadores são utilizados para:

- Adicionar automaticamente o token JWT às requisições
  protegidas.
- Identificar respostas relacionadas à autenticação.
- Tratar sessões inválidas ou expiradas.
- Redirecionar o usuário quando necessário.

## Camada de serviços

A comunicação com a API foi organizada em uma camada
de serviços, separando as requisições HTTP dos componentes
responsáveis pela interface.

```text
src/
└── services/
    ├── api.ts
    ├── auth.service.ts
    ├── disciplinas.service.ts
    └── tarefas.service.ts
```

### api.ts

Responsável pela configuração centralizada do Axios
e pelos interceptadores de requisição e resposta.

### auth.service.ts

Responsável pelas operações de autenticação, cadastro
de usuários e login com Google.

### disciplinas.service.ts

Responsável pelas operações relacionadas ao gerenciamento
de disciplinas.

### tarefas.service.ts

Responsável pelas operações relacionadas ao gerenciamento
de tarefas.

## Autenticação e controle de acesso

O sistema utiliza tokens JWT fornecidos pela API para
identificar os usuários autenticados.

Após a autenticação, o token e as informações públicas
do usuário são armazenados no localStorage.

As páginas privadas são protegidas contra acessos
não autenticados.

Ao realizar o logout, os dados da sessão são removidos
do armazenamento local.

A validação definitiva do token e da propriedade dos
recursos é realizada pelo back-end.

## Pré-requisitos

- Node.js
- npm
- Git
- API do Minha Tarefa em execução
- Configuração do Google OAuth

## Instalação e execução

### 1. Clonar o repositório

```bash
git clone https://github.com/dani-melo/minha-tarefa-ui.git
```

### 2. Acessar o diretório

```bash
cd minha-tarefa-ui
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Criar um arquivo .env na raiz do projeto e configurar
a URL da API.

```env
VITE_API_URL=http://localhost:3000
```

Também é necessário configurar a identificação do
cliente Google OAuth conforme a configuração utilizada
no projeto.

### 5. Executar a aplicação

```bash
npm run dev
```

A aplicação estará disponível localmente em:

http://localhost:5173

Para utilizar todas as funcionalidades, a API deverá
estar em execução.

## Build de produção

Para gerar a versão de produção da aplicação:

```bash
npm run build
```

Os arquivos gerados serão disponibilizados na pasta dist.

Para visualizar localmente a versão de produção:

```bash
npm run preview
```

## Status do projeto

### Entrega 4

- [x] Definição das tecnologias front-end.
- [x] Criação do repositório remoto.
- [x] Implementação da identidade visual.
- [x] Desenvolvimento das interfaces.
- [x] Gerenciamento de disciplinas.
- [x] Gerenciamento de tarefas.
- [x] Autenticação pelo Google.
- [x] Cadastro com e-mail e senha.
- [x] Login com e-mail e senha.
- [x] Exibição e ocultação de senha.
- [x] Proteção das rotas privadas.
- [x] Controle da sessão do usuário.
- [x] Configuração do Axios.
- [x] Implementação da camada de serviços.
- [x] Integração com a API REST.
- [x] Página inicial com dados reais.
- [x] Pesquisa e filtragem de tarefas.
- [x] Feedback de carregamento e mensagens de erro.
- [x] Geração do build de produção.
- [ ] Conclusão dos testes complementares.

### Próximas etapas — Entrega 5

- [ ] Implementação da recuperação de senha.
- [ ] Integração da recuperação de senha com a API.
- [ ] Revisão da responsividade.
- [ ] Revisão da experiência do usuário.
- [ ] Revisão das dependências.
- [ ] Testes finais de integração.
- [ ] Configuração do ambiente de produção.
- [ ] Publicação do front-end na Vercel.
- [ ] Atualização da documentação final.

## Repositório do back-end

https://github.com/dani-melo/minha-tarefa-api

## Desenvolvedoras

- Daniele Rocha Melo
- Edilane

## Instituição

Universidade Estadual do Piauí — UESPI

Universidade Aberta do Piauí — UAPI

Curso: Tecnologia em Sistemas para Internet

## Finalidade

Projeto desenvolvido para fins acadêmicos.
