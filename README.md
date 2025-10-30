# Projeto: trabalho-typescript (Conversão para TypeScript)

Este projeto é uma conversão para **TypeScript** do projeto original Node.js baseado no repositório [antunesricardo/trabalho-node](https://github.com/antunesricardo/trabalho-node). Ele utiliza o framework Express, Sequelize como ORM e MySQL para o banco de dados.

## Pré-requisitos

Para executar este projeto, você precisará ter instalado:

*   [Node.js](https://nodejs.org/) (versão 18 ou superior)
*   [pnpm](https://pnpm.io/) (gerenciador de pacotes)
*   Um servidor de banco de dados [MySQL](https://www.mysql.com/) em execução.

## Instalação e Configuração

Siga os passos abaixo para configurar e rodar o projeto em sua máquina local.

### 1. Descompactar o Projeto

Descompacte o arquivo `trabalho-typescript.tar.gz` em um diretório de sua preferência.

### 2. Instalar Dependências

Navegue até o diretório raiz do projeto (`trabalho-typescript`) e execute o comando:

```bash
pnpm install
```

### 3. Configuração do Ambiente

O projeto utiliza variáveis de ambiente para a configuração.

1.  Crie ou edite o arquivo `.env` na raiz do projeto.
2.  Preencha as variáveis com suas credenciais do MySQL.

**Conteúdo do arquivo `.env` (exemplo):**

```
DATABASE_HOST='localhost'
DATABASE_PORT=3306
DATABASE_USER='root'
DATABASE_PASSWORD='root'
DATABASE_NAME='projeto-type'
PORT=3000
```

> **Nota:** Certifique-se de que o banco de dados (`projeto-type` no exemplo) esteja criado no seu servidor MySQL. O Sequelize cuidará da criação das tabelas.

## Executando o Projeto

O projeto utiliza `ts-node-dev` para rodar diretamente os arquivos TypeScript em modo de desenvolvimento.

### Modo de Desenvolvimento (com *hot-reloading*)

Para iniciar o servidor em modo de desenvolvimento:

```bash
pnpm run dev
```

O servidor estará rodando em `http://localhost:3000` (ou na porta que você configurou no `.env`).

### Compilação e Execução em Produção

Para compilar o código TypeScript para JavaScript (pasta `dist`):

```bash
pnpm run build
```

Para iniciar o servidor a partir do código compilado (produção):

```bash
pnpm run start
```

## Scripts Disponíveis

*   `pnpm run dev`: Inicia o servidor em modo de desenvolvimento (TypeScript com *hot-reloading*).
*   `pnpm run build`: Compila o código TypeScript para JavaScript (pasta `dist`).
*   `pnpm run start`: Inicia o servidor a partir do código compilado (produção).
*   `pnpm run db`: Executa o script de sincronização do banco de dados (cria/atualiza as tabelas).
*   `pnpm run test`: Script de teste (atualmente não implementado).
