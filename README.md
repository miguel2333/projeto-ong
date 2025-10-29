# 🌍 ONG Esperança - Aplicação Web Dinâmica

Este projeto é uma **Single Page Application (SPA)** desenvolvida para a **ONG Esperança**. O objetivo foi transformar a interface estática em uma aplicação dinâmica e interativa, cumprindo os requisitos de **JavaScript Avançado**, **Validação de Dados**, **Acessibilidade (WCAG 2.1)** e **Controle de Versão profissional**.

## 🔗 Como Executar e Utilizar

### Estrutura do Projeto

O projeto adota uma arquitetura de SPA e está organizado da seguinte forma:

### Para Rodar a Aplicação

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/miguel2333/projeto-ong.git
    ```
2.  **Abra o arquivo:**
    Abra o arquivo `index.html` diretamente em seu navegador.

### Navegação (SPA)

- A navegação entre **Início**, **Projetos** e **Cadastro** é **instantânea** (sem recarregar a página), pois o conteúdo é injetado dinamicamente no DOM através do JavaScript.
- Note que a URL reflete o estado da aplicação (ex: `index.html#/projetos`), utilizando um **Hash Router**.

## ⚙️ Tecnologias e Arquitetura

### 1. JavaScript (Avançado)

O código JS é a espinha dorsal do projeto, dividindo-se em módulos lógicos:

- **Single Page Application (SPA):** Implementação de um sistema de roteamento baseado em _Hash Change_. O `script.js` carrega a view correta (`home`, `projetos` ou `cadastro`) sem forçar um _full reload_ do navegador.
- **Templates JavaScript:** O conteúdo de todas as "páginas" é armazenado como _Template Literals_ (strings HTML) em um objeto (`templates`). A função `renderView` realiza a **Manipulação do DOM** injetando o template ativo na área `<main id="app-content">`.
- **Código JavaScript Modular:** O arquivo `script.js` está estruturado em seções lógicas (`TEMPLATES`, `VALIDAÇÃO`, `DOM/ROTEAMENTO`) para organização e fácil manutenção.

### 2. Validação de Formulário (Cadastro)

A página de **Cadastro** possui um sistema de verificação de consistência de dados que cumpre o requisito de **aviso ao usuário de preenchimento incorreto**:

- **Regras de Consistência:** Utiliza a função `validateForm` que aplica validações específicas para campos cruciais (Ex: verifica se o **CPF** e **CEP** têm o número correto de dígitos e se o **Email** segue o padrão `@`).
- **Feedback Visual:** Em caso de erro, a função exibe uma mensagem de erro abaixo do campo e destaca o _input_ com uma borda vermelha.
- **Sucesso:** Se a validação for completa, um Modal de Sucesso é exibido, e o formulário é limpo.
- **Máscaras:** O código também inclui máscaras para CPF, Telefone e CEP para melhorar a usabilidade.
